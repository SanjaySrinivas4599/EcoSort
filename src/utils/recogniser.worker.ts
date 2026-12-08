/// <reference lib="webworker" />
/**
 * Background worker for photo recognition (MobileCLIP-S0 via Transformers.js).
 * Running here keeps the page responsive while the model loads and works.
 *
 * Messages in:
 *   { type: 'init', prompts: string[], cached?: Float32Array }  -> loads models; computes item embeddings if not cached
 *   { type: 'embed-image', id, urls: string[] }                 -> averaged, normalised image embedding
 * Messages out:
 *   { type: 'stage', stage, progress? } | { type: 'ready', itemEmbeddings?: Float32Array, dim }
 *   { type: 'image', id, embedding } | { type: 'error', id?, message }
 */
import {
  AutoTokenizer,
  CLIPTextModelWithProjection,
  AutoProcessor,
  CLIPVisionModelWithProjection,
  RawImage,
} from '@huggingface/transformers';

const MODEL_ID = 'Xenova/mobileclip_s0';
const ctx = self as unknown as DedicatedWorkerGlobalScope;

type Model = (inputs: unknown) => Promise<Record<string, { data: Float32Array; dims: number[] }>>;
let processor: ((img: unknown) => Promise<unknown>) | null = null;
let vision: Model | null = null;

function normalise(v: Float32Array): Float32Array {
  let n = 0;
  for (let i = 0; i < v.length; i++) n += v[i] * v[i];
  n = Math.sqrt(n) || 1;
  const out = new Float32Array(v.length);
  for (let i = 0; i < v.length; i++) out[i] = v[i] / n;
  return out;
}

async function init(prompts: string[], cached?: Float32Array) {
  ctx.postMessage({ type: 'stage', stage: 'downloading' });
  // WebAssembly (CPU): WebGPU gave wrong numbers for this model in testing.
  processor = (await AutoProcessor.from_pretrained(MODEL_ID)) as unknown as typeof processor;
  vision = (await CLIPVisionModelWithProjection.from_pretrained(MODEL_ID, { device: 'wasm', dtype: 'fp32' })) as unknown as Model;

  if (cached && cached.length % prompts.length === 0) {
    ctx.postMessage({ type: 'ready', dim: cached.length / prompts.length });
    return;
  }

  ctx.postMessage({ type: 'stage', stage: 'preparing-items', progress: 0 });
  const tokenizer = await AutoTokenizer.from_pretrained(MODEL_ID);
  const text = (await CLIPTextModelWithProjection.from_pretrained(MODEL_ID, { device: 'wasm', dtype: 'q8' })) as unknown as Model;
  let flat: Float32Array | null = null;
  let dim = 0;
  const BATCH = 16;
  for (let i = 0; i < prompts.length; i += BATCH) {
    const inputs = tokenizer(prompts.slice(i, i + BATCH), { padding: 'max_length', truncation: true });
    const { text_embeds } = await text(inputs);
    const [rows, d] = text_embeds.dims;
    if (!flat) {
      dim = d;
      flat = new Float32Array(prompts.length * d);
    }
    for (let r = 0; r < rows; r++) flat.set(normalise(text_embeds.data.slice(r * d, (r + 1) * d)), (i + r) * d);
    ctx.postMessage({ type: 'stage', stage: 'preparing-items', progress: Math.min(1, (i + BATCH) / prompts.length) });
  }
  ctx.postMessage({ type: 'ready', itemEmbeddings: flat, dim }, [flat!.buffer]);
}

async function embedImage(urls: string[]): Promise<Float32Array> {
  if (!processor || !vision) throw new Error('Recogniser not loaded');
  let sum: Float32Array | null = null;
  for (const url of urls) {
    const image = await RawImage.fromURL(url);
    const inputs = await processor(image);
    const { image_embeds } = await vision(inputs);
    const e = normalise(image_embeds.data);
    if (!sum) sum = e;
    else for (let i = 0; i < e.length; i++) sum[i] += e[i];
  }
  return normalise(sum!);
}

ctx.onmessage = async (ev: MessageEvent) => {
  const msg = ev.data;
  try {
    if (msg.type === 'init') await init(msg.prompts, msg.cached);
    else if (msg.type === 'embed-image') {
      const embedding = await embedImage(msg.urls);
      ctx.postMessage({ type: 'image', id: msg.id, embedding }, [embedding.buffer]);
    }
  } catch (err) {
    ctx.postMessage({ type: 'error', id: msg.id, message: err instanceof Error ? err.message : String(err) });
  }
};
