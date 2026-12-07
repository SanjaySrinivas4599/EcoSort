import type { ScanPrediction } from './scanMapping';

/**
 * On-device image recognition with TensorFlow.js + MobileNet v2.
 * Everything runs in the browser: photos are never uploaded.
 *
 * The model (~14 MB) is downloaded once on first scan and cached by the browser.
 * If you copy the model files into public/models/mobilenet/ (model.json + weight shards),
 * the site uses that copy and works fully offline. Otherwise it loads Google's hosted copy.
 */

type Classifier = { classify: (img: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement, topk?: number) => Promise<{ className: string; probability: number }[]> };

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
      const sources: (string | undefined)[] = [await localModelUrl(), undefined, GCS_MODEL_URL].filter(
        (u, i) => i === 1 || u !== undefined,
      );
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

export async function classifyImage(el: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement): Promise<ScanPrediction[]> {
  const model = await loadScanner();
  const preds = await model.classify(el, 10);
  return preds.map((p) => ({ label: p.className, confidence: p.probability }));
}
