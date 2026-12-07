/**
 * Talks to the Netlify Functions in netlify/functions (backed by Netlify Blobs).
 * Every call fails quietly: if the API isn't there (local dev, offline, preview), the site still works.
 */

export interface CommunityStats {
  checks: number;
  scans: number;
  topItems: { id: string; name: string; count: number }[];
  updatedAt: string;
}

export interface SuggestionList {
  total: number;
  latest: { item: string; category: string; createdAt: string }[];
}

const recentlySent = new Set<string>();

export async function recordCheck(type: 'search' | 'scan', itemId: string, name: string): Promise<void> {
  // Don't count the same item twice in a row from the same visit
  const key = `${type}:${itemId}`;
  if (recentlySent.has(key)) return;
  recentlySent.add(key);
  setTimeout(() => recentlySent.delete(key), 60_000);
  try {
    await fetch('/api/stats', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ type, itemId, name }),
      keepalive: true,
    });
    window.dispatchEvent(new Event('ecosort:stats-changed'));
  } catch {
    /* offline or no API: ignore */
  }
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export const fetchStats = () => getJson<CommunityStats>('/api/stats');
export const fetchSuggestions = () => getJson<SuggestionList>('/api/suggestions');

export async function sendSuggestion(data: { item: string; category: string; note: string; website: string }): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/suggestions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json().catch(() => ({}));
    return res.ok ? { ok: true } : { ok: false, error: body.error || 'Could not save. Try again.' };
  } catch {
    return { ok: false, error: 'You seem to be offline. Try again when connected.' };
  }
}
