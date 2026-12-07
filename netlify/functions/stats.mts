import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';

/**
 * Community stats, stored in Netlify Blobs (free, built into Netlify).
 *  GET  /api/stats                      → { checks, scans, topItems: [{ id, name, count }] }
 *  POST /api/stats { type, itemId, name } → records one check ("search") or scan ("scan")
 */

interface Stats {
  checks: number;
  scans: number;
  items: Record<string, { name: string; count: number }>;
  updatedAt: string;
}

const EMPTY: Stats = { checks: 0, scans: 0, items: {}, updatedAt: new Date(0).toISOString() };
const KEY = 'community-stats';
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const clean = (s: unknown, max: number) =>
  typeof s === 'string' ? s.replace(/[<>]/g, '').trim().slice(0, max) : '';

export default async (req: Request) => {
  const store = getStore({ name: 'ecosort', consistency: 'strong' });

  if (req.method === 'GET') {
    const stats = ((await store.get(KEY, { type: 'json' })) as Stats | null) ?? EMPTY;
    const topItems = Object.entries(stats.items)
      .map(([id, v]) => ({ id, name: v.name, count: v.count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    return json({ checks: stats.checks, scans: stats.scans, topItems, updatedAt: stats.updatedAt });
  }

  if (req.method === 'POST') {
    let body: { type?: string; itemId?: string; name?: string };
    try {
      body = await req.json();
    } catch {
      return json({ error: 'Invalid JSON' }, 400);
    }
    const type = body.type === 'scan' ? 'scan' : body.type === 'search' ? 'search' : null;
    const itemId = clean(body.itemId, 60).toLowerCase().replace(/[^a-z0-9-]/g, '');
    const name = clean(body.name, 60);
    if (!type || !itemId || !name) return json({ error: 'type, itemId and name are required' }, 400);

    const stats = ((await store.get(KEY, { type: 'json' })) as Stats | null) ?? structuredClone(EMPTY);
    if (type === 'scan') stats.scans += 1;
    else stats.checks += 1;
    const entry = stats.items[itemId] ?? { name, count: 0 };
    entry.count += 1;
    entry.name = name;
    stats.items[itemId] = entry;
    // Keep the record small: only the 200 most-checked items
    const ids = Object.keys(stats.items);
    if (ids.length > 200) {
      ids.sort((a, b) => stats.items[a].count - stats.items[b].count)
        .slice(0, ids.length - 200)
        .forEach((id) => delete stats.items[id]);
    }
    stats.updatedAt = new Date().toISOString();
    await store.setJSON(KEY, stats);
    return json({ ok: true, checks: stats.checks, scans: stats.scans });
  }

  return json({ error: 'Method not allowed' }, 405);
};

export const config: Config = { path: '/api/stats' };
