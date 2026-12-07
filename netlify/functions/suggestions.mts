import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';

/**
 * "Suggest a missing item", stored in Netlify Blobs.
 *  GET  /api/suggestions                         → { total, latest: [{ item, category, createdAt }] }
 *  POST /api/suggestions { item, category, note } → saves one suggestion (no personal data)
 */

const CATEGORIES = ['Wet', 'Dry', 'Recyclable', 'E-Waste', 'Hazardous', 'Not sure'];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const clean = (s: unknown, max: number) =>
  typeof s === 'string' ? s.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max) : '';

export default async (req: Request) => {
  const store = getStore({ name: 'ecosort-suggestions', consistency: 'strong' });

  if (req.method === 'GET') {
    const { blobs } = await store.list();
    // Keys start with a timestamp, so sorting by key = newest first
    const keys = blobs.map((b) => b.key).sort().reverse().slice(0, 8);
    const latest = (
      await Promise.all(keys.map((k) => store.get(k, { type: 'json' }) as Promise<Record<string, string> | null>))
    )
      .filter(Boolean)
      .map((s) => ({ item: s!.item, category: s!.category, createdAt: s!.createdAt }));
    return json({ total: blobs.length, latest });
  }

  if (req.method === 'POST') {
    let body: { item?: string; category?: string; note?: string; website?: string };
    try {
      body = await req.json();
    } catch {
      return json({ error: 'Invalid JSON' }, 400);
    }
    // Hidden "website" field: real people leave it empty, simple bots fill it in
    if (body.website) return json({ ok: true });
    const item = clean(body.item, 60);
    if (item.length < 2) return json({ error: 'Please enter the item name' }, 400);
    const category = CATEGORIES.includes(body.category ?? '') ? body.category! : 'Not sure';
    const note = clean(body.note, 200);
    const createdAt = new Date().toISOString();
    const key = `${createdAt}-${Math.random().toString(36).slice(2, 8)}`;
    await store.setJSON(key, { item, category, note, createdAt });
    return json({ ok: true });
  }

  return json({ error: 'Method not allowed' }, 405);
};

export const config: Config = { path: '/api/suggestions' };
