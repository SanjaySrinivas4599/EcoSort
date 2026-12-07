import { matchPredictions, type ScanPrediction } from './scanMapping';

/**
 * On-device photo recognition with TensorFlow.js + MobileNet v2.
 * Everything runs in the browser: photos are never uploaded.
 *
 * The model (~14 MB) is downloaded once on first use and cached (the service worker keeps it offline).
 * If you copy the model files into public/models/mobilenet/ (model.json + weight shards),
 * the site uses that copy instead of Google's hosted one.
 */

type Classifiable = HTMLImageElement | HTMLVideoElement | HTMLCanvasElement;
type Classifier = { classify: (img: Classifiable, topk?: number) => Promise<{ className: string; probability: number }[]> };

let modelPromise: Promise<Classifier> | null = null;

const GCS_MODEL_URL = 'https://storage.googleapis.com/tfjs-models/savedmodel/mobilenet_v2_1.0_224/model.json';

async function localModelUrl(): Promise<string | undefined> {
  const url = `${import.meta.env.BASE_URL}models/mobilenet/model.json`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    const type = res.headers.get('content-type') || '';
    return res.ok && !type.includes('text/html') ? url : undefined;
  } catch {
    return undefined;
  }
}

export function loadScanner(): Promise<Classifier> {
  if (!modelPromise) {
    modelPromise = (async () => {
      const tf = await import('@tensorflow/tfjs');
      await tf.ready();
      const mobilenet = await import('@tensorflow-models/mobilenet');
      // Try a bundled copy first, then Google's TF Hub copy, then Google Cloud Storage.
      const sources: (string | undefined)[] = [];
      const local = await localModelUrl();
      if (local) sources.push(local);
      sources.push(undefined, GCS_MODEL_URL);
      let lastError: unknown;
      for (const modelUrl of sources) {
        try {
          return await mobilenet.load(modelUrl ? { version: 2, alpha: 1.0, modelUrl } : { version: 2, alpha: 1.0 });
        } catch (err) {
          lastError = err;
        }
      }
      throw lastError;
    })();
    // Allow a retry if loading failed (e.g. offline)
    modelPromise.catch(() => {
      modelPromise = null;
    });
  }
  return modelPromise;
}

/** Square crop of the image's centre, scaled to the model's 224 px input. */
function centreCrop(el: HTMLImageElement | HTMLCanvasElement, fraction: number): HTMLCanvasElement {
  const w = el instanceof HTMLImageElement ? el.naturalWidth : el.width;
  const h = el instanceof HTMLImageElement ? el.naturalHeight : el.height;
  const side = Math.min(w, h) * fraction;
  const c = document.createElement('canvas');
  c.width = 224;
  c.height = 224;
  c.getContext('2d')!.drawImage(el, (w - side) / 2, (h - side) / 2, side, side, 0, 0, 224, 224);
  return c;
}

/**
 * Looks at the photo three ways (whole picture, centre square, tighter centre) and averages
 * the model's guesses. One view can be fooled by background clutter; the average is steadier.
 */
export async function classifyImage(el: HTMLImageElement | HTMLCanvasElement): Promise<ScanPrediction[]> {
  const model = await loadScanner();
  const views: Classifiable[] = [el, centreCrop(el, 1), centreCrop(el, 0.7)];
  const totals = new Map<string, number>();
  for (const v of views) {
    const preds = await model.classify(v, 15);
    for (const p of preds) totals.set(p.className, (totals.get(p.className) ?? 0) + p.probability / views.length);
  }
  return [...totals.entries()]
    .map(([label, confidence]) => ({ label, confidence }))
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 15);
}

/**
 * Test helper, callable from the browser console on the live site:
 *   await ecosortIdentify('https://upload.wikimedia.org/…/laptop.jpg')
 * Returns the model's raw guesses and the bin EcoSort would show.
 */
async function identifyFromUrl(url: string) {
  const blob = await (await fetch(url)).blob();
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();
  const preds = await classifyImage(img);
  const matches = matchPredictions(preds);
  return {
    guesses: preds.slice(0, 5).map((p) => `${p.label.split(',')[0]} ${(p.confidence * 100).toFixed(0)}%`),
    result: matches[0] ? `${matches[0].item.name} → ${matches[0].item.category} (${matches[0].item.binColor})` : 'not recognised',
  };
}
if (typeof window !== 'undefined') {
  (window as unknown as { ecosortIdentify: typeof identifyFromUrl }).ecosortIdentify = identifyFromUrl;
}
