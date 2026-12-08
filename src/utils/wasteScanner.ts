import { wasteData, WasteItem, WasteCategory } from '../data/wasteData';

/**
 * Photo recognition across ALL EcoSort items, on-device.
 *
 * Uses MobileCLIP-S0 (Apple, via Transformers.js), a model that compares a photo with text.
 * Every item in wasteData is described as "a photo of <item name>"; the photo is matched against
 * all of them, so any item in the category list can be recognised.
 *
 * - The model runs in a background worker (recogniser.worker.ts) so the page never freezes.
 * - Runs in the browser (WebAssembly). Photos are never uploaded.
 * - First use downloads the model once (~90 MB) from Hugging Face; the browser keeps it afterwards.
 * - The item descriptions are turned into numbers ("embeddings") once and saved in this browser,
 *   so later photos are matched in a few seconds.
 */

const TEXT_CACHE_KEY = `ecosort-clip-text-v3-${wasteData.length}`;

export interface ItemMatch {
  item: WasteItem;
  /** Probability for this item among all items (0..1) */
  confidence: number;
  /** Probability summed over every item in the same bin (0..1) */
  categoryConfidence: number;
}

export type LoadStage = 'downloading' | 'preparing-items' | 'ready';

let stageListener: ((s: LoadStage, progress?: number) => void) | null = null;
export function onLoadStage(fn: ((s: LoadStage, progress?: number) => void) | null) {
  stageListener = fn;
}

/** Text used for each item. Names like "Banana Peel" or "AA Battery" read naturally after "a photo of". */
const prompts = wasteData.map((item) => `a photo of ${item.name.toLowerCase()}`);

// ---- cache helpers (item embeddings saved in this browser)
function saveEmbeddings(flat: Float32Array) {
  try {
    const bytes = new Uint8Array(flat.buffer, flat.byteOffset, flat.byteLength);
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    localStorage.setItem(TEXT_CACHE_KEY, btoa(s));
  } catch {
    /* storage full or blocked: recompute next time */
  }
}
function loadEmbeddings(): Float32Array | undefined {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('ecosort-clip-text-') && k !== TEXT_CACHE_KEY)
      .forEach((k) => localStorage.removeItem(k));
    const b64 = localStorage.getItem(TEXT_CACHE_KEY);
    if (!b64) return undefined;
    const s = atob(b64);
    const bytes = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
    return new Float32Array(bytes.buffer);
  } catch {
    return undefined;
  }
}

// ---- worker plumbing
interface Recogniser {
  embedImage: (urls: string[]) => Promise<Float32Array>;
  items: Float32Array; // flat, normalised, wasteData.length × dim
  dim: number;
}

let recogniserPromise: Promise<Recogniser> | null = null;

function startWorker(): Promise<Recogniser> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./recogniser.worker.ts', import.meta.url), { type: 'module' });
    const pending = new Map<number, { ok: (e: Float32Array) => void; fail: (e: Error) => void }>();
    let nextId = 1;
    const cached = loadEmbeddings();
    let items: Float32Array | undefined = cached;

    const embedImage = (urls: string[]) =>
      new Promise<Float32Array>((ok, fail) => {
        const id = nextId++;
        pending.set(id, { ok, fail });
        worker.postMessage({ type: 'embed-image', id, urls });
      });

    worker.onmessage = (ev: MessageEvent) => {
      const m = ev.data;
      if (m.type === 'stage') stageListener?.(m.stage, m.progress);
      else if (m.type === 'ready') {
        if (m.itemEmbeddings) {
          items = m.itemEmbeddings as Float32Array;
          saveEmbeddings(items);
        }
        stageListener?.('ready');
        resolve({ embedImage, items: items!, dim: m.dim });
      } else if (m.type === 'image') {
        pending.get(m.id)?.ok(m.embedding);
        pending.delete(m.id);
      } else if (m.type === 'error') {
        if (m.id && pending.has(m.id)) {
          pending.get(m.id)!.fail(new Error(m.message));
          pending.delete(m.id);
        } else {
          worker.terminate();
          reject(new Error(m.message));
        }
      }
    };
    worker.onerror = (e) => {
      worker.terminate();
      reject(new Error(e.message || 'Recogniser failed to start'));
    };
    worker.postMessage({ type: 'init', prompts, cached });
  });
}

export function loadScanner(): Promise<Recogniser> {
  if (!recogniserPromise) {
    recogniserPromise = startWorker();
    recogniserPromise.catch(() => {
      recogniserPromise = null; // allow a retry (e.g. came back online)
    });
  }
  return recogniserPromise;
}

/** A square copy of the photo with the whole item visible (the model itself crops to the centre). */
function paddedSquare(img: HTMLImageElement): string {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const side = Math.max(w, h);
  const c = document.createElement('canvas');
  c.width = c.height = Math.min(side, 512);
  const scale = c.width / side;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, ((side - w) / 2) * scale, ((side - h) / 2) * scale, w * scale, h * scale);
  return c.toDataURL('image/jpeg', 0.92);
}

/** Recognise the item in a photo. Returns all items ranked, best first. */
export async function identifyImage(img: HTMLImageElement): Promise<ItemMatch[]> {
  const r = await loadScanner();
  // Two views, averaged: the model's own centre crop, and the whole photo padded to a square.
  const emb = await r.embedImage([img.src, paddedSquare(img)]);

  const LOGIT_SCALE = 100;
  const n = wasteData.length;
  const logits = new Array<number>(n);
  for (let k = 0; k < n; k++) {
    let d = 0;
    const off = k * r.dim;
    for (let i = 0; i < r.dim; i++) d += r.items[off + i] * emb[i];
    logits[k] = d * LOGIT_SCALE;
  }
  const max = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - max));
  const sum = exps.reduce((x, y) => x + y, 0);
  const probs = exps.map((e) => e / sum);

  const byCategory = new Map<WasteCategory, number>();
  wasteData.forEach((item, i) => byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + probs[i]));

  return wasteData
    .map((item, i) => ({ item, confidence: probs[i], categoryConfidence: byCategory.get(item.category) ?? 0 }))
    .sort((x, y) => y.confidence - x.confidence);
}

/**
 * Test helper for the browser console on the live site:
 *   await ecosortIdentify('https://upload.wikimedia.org/…/laptop.jpg')
 */
async function identifyFromUrl(url: string) {
  const blob = await (await fetch(url)).blob();
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();
  const ranked = await identifyImage(img);
  return ranked.slice(0, 3).map((m) => `${m.item.name} ${(m.confidence * 100).toFixed(0)}% → ${m.item.category} (${m.item.binColor})`);
}
if (typeof window !== 'undefined') {
  (window as unknown as { ecosortIdentify: typeof identifyFromUrl }).ecosortIdentify = identifyFromUrl;
}
