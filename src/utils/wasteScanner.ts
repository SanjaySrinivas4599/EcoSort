import { wasteData, WasteItem, WasteCategory } from '../data/wasteData';

/**
 * Photo recognition across ALL EcoSort items, on-device.
 *
 * Uses MobileCLIP-S0 (Apple, via Transformers.js), a model that compares a photo with text.
 * Every one of the items in wasteData is described as "a photo of <item name>"; the photo is matched
 * against all of them, so any item in the category list can be recognised, not just a fixed set
 * of general object classes.
 *
 * - Runs in the browser (WebAssembly). Photos are never uploaded.
 * - First use downloads the model once (~90 MB) from Hugging Face; the browser keeps it afterwards.
 * - The item descriptions are turned into numbers ("embeddings") once and saved in the browser,
 *   so later photos are matched in a second or two.
 */

const MODEL_ID = 'Xenova/mobileclip_s0';
const TEXT_CACHE_KEY = `ecosort-clip-text-v3-${wasteData.length}`;

export interface ItemMatch {
  item: WasteItem;
  /** Probability for this item among all items (0..1) */
  confidence: number;
  /** Probability summed over every item in the same bin (0..1) */
  categoryConfidence: number;
}

export type LoadStage = 'downloading' | 'preparing-items' | 'ready';

type Embeddings = Float32Array[];
interface Recogniser {
  imageEmbedding: (url: string) => Promise<Float32Array>;
  itemEmbeddings: Embeddings;
}

let recogniserPromise: Promise<Recogniser> | null = null;
let stageListener: ((s: LoadStage, progress?: number) => void) | null = null;

export function onLoadStage(fn: ((s: LoadStage, progress?: number) => void) | null) {
  stageListener = fn;
}

function normalise(v: Float32Array): Float32Array {
  let n = 0;
  for (let i = 0; i < v.length; i++) n += v[i] * v[i];
  n = Math.sqrt(n) || 1;
  const out = new Float32Array(v.length);
  for (let i = 0; i < v.length; i++) out[i] = v[i] / n;
  return out;
}

function toBase64(arr: Float32Array): string {
  const bytes = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromBase64(b64: string): Float32Array {
  const s = atob(b64);
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  return new Float32Array(bytes.buffer);
}

/** Text used for each item. Names like "Banana Peel" or "AA Battery" read naturally after "a photo of". */
function promptFor(item: WasteItem): string {
  return `a photo of ${item.name.toLowerCase()}`;
}

async function load(): Promise<Recogniser> {
  stageListener?.('downloading');
  const tf = await import('@huggingface/transformers');
  const { AutoTokenizer, CLIPTextModelWithProjection, AutoProcessor, CLIPVisionModelWithProjection, RawImage } = tf;

  // WebAssembly (CPU) everywhere: WebGPU gave wrong numbers for this model in testing.
  const opts = (dtype: string) => ({ device: 'wasm', dtype }) as Record<string, unknown>;
  const fallback = opts;

  const processor = await AutoProcessor.from_pretrained(MODEL_ID);
  // The vision model is sensitive to quantisation, so it stays full precision.
  const vision = await CLIPVisionModelWithProjection.from_pretrained(MODEL_ID, opts('fp32')).catch(() =>
    CLIPVisionModelWithProjection.from_pretrained(MODEL_ID, fallback('fp32')),
  );

  // Remove item data saved by older versions
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('ecosort-clip-text-') && k !== TEXT_CACHE_KEY)
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }

  // ---- Item embeddings: from the browser's cache, or computed once
  let itemEmbeddings: Embeddings | null = null;
  try {
    const cached = localStorage.getItem(TEXT_CACHE_KEY);
    if (cached) {
      const all = fromBase64(cached);
      const dim = all.length / wasteData.length;
      if (Number.isInteger(dim)) itemEmbeddings = wasteData.map((_, i) => all.slice(i * dim, (i + 1) * dim));
    }
  } catch {
    itemEmbeddings = null;
  }

  if (!itemEmbeddings) {
    stageListener?.('preparing-items', 0);
    const tokenizer = await AutoTokenizer.from_pretrained(MODEL_ID);
    const text = await CLIPTextModelWithProjection.from_pretrained(MODEL_ID, opts('q8')).catch(() =>
      CLIPTextModelWithProjection.from_pretrained(MODEL_ID, fallback('fp32')),
    );
    const prompts = wasteData.map(promptFor);
    const out: Embeddings = [];
    const BATCH = 32;
    for (let i = 0; i < prompts.length; i += BATCH) {
      const inputs = tokenizer(prompts.slice(i, i + BATCH), { padding: 'max_length', truncation: true });
      const { text_embeds } = await text(inputs);
      const [rows, dim] = text_embeds.dims as number[];
      const data = text_embeds.data as Float32Array;
      for (let r = 0; r < rows; r++) out.push(normalise(data.slice(r * dim, (r + 1) * dim)));
      stageListener?.('preparing-items', Math.min(1, (i + BATCH) / prompts.length));
    }
    itemEmbeddings = out;
    try {
      const flat = new Float32Array(out.length * out[0].length);
      out.forEach((e, i) => flat.set(e, i * e.length));
      localStorage.setItem(TEXT_CACHE_KEY, toBase64(flat));
    } catch {
      /* storage full or blocked: recompute next time */
    }
  }

  const imageEmbedding = async (url: string) => {
    const image = await RawImage.fromURL(url);
    const inputs = await processor(image);
    const { image_embeds } = await vision(inputs);
    return normalise(image_embeds.data as Float32Array);
  };

  stageListener?.('ready');
  return { imageEmbedding, itemEmbeddings };
}

export function loadScanner(): Promise<Recogniser> {
  if (!recogniserPromise) {
    recogniserPromise = load();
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
  // Two views: the model's own centre crop, and the whole photo padded to a square. Averaged for stability.
  const a = await r.imageEmbedding(img.src);
  const b = await r.imageEmbedding(paddedSquare(img));
  const emb = normalise(a.map((v, i) => v + b[i]));

  const LOGIT_SCALE = 100;
  const logits = r.itemEmbeddings.map((t) => {
    let d = 0;
    for (let i = 0; i < t.length; i++) d += t[i] * emb[i];
    return d * LOGIT_SCALE;
  });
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
