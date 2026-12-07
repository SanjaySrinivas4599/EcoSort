import { wasteData, WasteItem, WasteCategory } from '../data/wasteData';

export type CategoryFilterType = 'All' | WasteCategory;

export interface SearchResult {
  exactMatch?: WasteItem;
  matches: WasteItem[];
  didYouMean?: WasteItem;
  isAmbiguous?: boolean;
  ambiguousMessage?: string;
}

/**
 * Normalizes query text: converts to lowercase, trims whitespace, reduces repeated spaces, and strips punctuation.
 */
export function normalizeQuery(query: string): string {
  return query
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Calculates Levenshtein distance for deterministic typo tolerance.
 */
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

/**
 * Finds closest fuzzy match for "Did you mean?" suggestions when no direct matches exist.
 */
export function getDidYouMeanSuggestion(query: string): WasteItem | undefined {
  const normQuery = normalizeQuery(query);
  if (!normQuery || normQuery.length < 3) return undefined;

  let bestItem: WasteItem | undefined = undefined;
  let minDistance = Infinity;

  for (const item of wasteData) {
    const candidates = [item.name, ...item.keywords, ...item.aliases];
    for (const cand of candidates) {
      const candLower = normalizeQuery(cand);
      const dist = levenshteinDistance(normQuery, candLower);

      // Max allowable distance based on query length
      const maxAllowedDist = normQuery.length <= 5 ? 2 : 3;

      if (dist < minDistance && dist <= maxAllowedDist) {
        minDistance = dist;
        bestItem = item;
      }
    }
  }

  return bestItem;
}

/**
 * Multi-priority search engine with ranking & disambiguation.
 */
// Describing words people add that don't change the item ("old phone", "broken laptop").
const FILLER_WORDS = new Set([
  'old', 'used', 'broken', 'dead', 'damaged', 'spoiled', 'waste', 'empty', 'my', 'a', 'an',
  'the', 'some', 'small', 'big', 'dirty', 'torn', 'expired', 'faulty', 'not', 'working', 'discarded', 'scrap',
]);

export function stripFillerWords(normQuery: string): string {
  return normQuery.split(' ').filter((w) => !FILLER_WORDS.has(w)).join(' ');
}

// Short queries ("ac", "tv") must match a whole word or the start of a word, never the middle of one.
function containsQuery(text: string, q: string): boolean {
  if (q.length > 3) return text.includes(q);
  // 1–2 letters ("ac", "tv"): only an exact word counts; 3 letters: start of a word.
  return text.split(' ').some((word) => (q.length <= 2 ? word === q : word.startsWith(q)));
}

export function searchWasteItems(
  query: string,
  categoryFilter: CategoryFilterType = 'All'
): SearchResult {
  const first = searchWasteItemsRaw(query, categoryFilter);
  if (first.matches.length > 0) return first;
  const stripped = stripFillerWords(normalizeQuery(query));
  if (stripped && stripped !== normalizeQuery(query)) {
    const second = searchWasteItemsRaw(stripped, categoryFilter);
    if (second.matches.length > 0) return second;
  }
  return first;
}

function searchWasteItemsRaw(
  query: string,
  categoryFilter: CategoryFilterType = 'All'
): SearchResult {
  const normQuery = normalizeQuery(query);

  // Pool filtered by category if specified
  const pool = categoryFilter === 'All'
    ? wasteData
    : wasteData.filter((i) => i.category === categoryFilter);

  if (!normQuery) {
    return {
      exactMatch: pool.length > 0 ? pool[0] : undefined,
      matches: pool
    };
  }

  // Score matching items for ranking:
  // Priority 1: Exact item name (100)
  // Priority 2: Exact keyword or alias (90)
  // Priority 3: Name starts with query (75)
  // Priority 4: Keyword/alias starts with query (60)
  // Priority 5: Partial name or keyword/alias match (40-50)
  const scoredItems: { item: WasteItem; score: number }[] = [];

  for (const item of pool) {
    const itemNameNorm = normalizeQuery(item.name);
    const keywordsNorm = item.keywords.map(normalizeQuery);
    const aliasesNorm = item.aliases.map(normalizeQuery);
    const allTerms = [...keywordsNorm, ...aliasesNorm];

    let score = 0;

    // 1. Exact Name Match
    if (itemNameNorm === normQuery) {
      score = 100;
    }
    // 2. Exact Keyword or Alias Match
    else if (allTerms.includes(normQuery)) {
      score = 90;
    }
    // 3. Name Starts With Query
    else if (normQuery.length > 2 && itemNameNorm.startsWith(normQuery)) {
      score = 75;
    }
    // 4. Keyword / Alias Starts With Query
    else if (allTerms.some((t) => (normQuery.length > 2 ? t.startsWith(normQuery) : t.split(' ')[0] === normQuery))) {
      score = 60;
    }
    // 5. Name Contains Query
    else if (containsQuery(itemNameNorm, normQuery)) {
      score = 50;
    }
    // 6. Keyword / Alias Contains Query
    else if (allTerms.some((t) => containsQuery(t, normQuery))) {
      score = 40;
    }

    if (score > 0) {
      scoredItems.push({ item, score });
    }
  }

  // Sort descending by score
  scoredItems.sort((a, b) => b.score - a.score);

  const matches = scoredItems.map((si) => si.item);
  let exactMatch = scoredItems.length > 0 ? scoredItems[0].item : undefined;

  // Disambiguation check:
  // If exact query matches an item marked as isAmbiguous OR broad term matching >1 distinct categories/subcategories
  let isAmbiguous = false;
  let ambiguousMessage = undefined;

  if (matches.length > 1) {
    const topMatch = matches[0];
    const topScore = scoredItems[0].score;

    // Check if query is a generic ambiguous term or multiple high-confidence matches exist
    if (topMatch.isAmbiguous || (scoredItems.length >= 2 && scoredItems[1].score >= 85 && topScore <= 90)) {
      isAmbiguous = true;
      ambiguousMessage = `Which type of ${normQuery} do you have? Select the exact item below:`;
    }
  }

  // Compute "Did you mean?" if no direct matches were found
  const didYouMean = matches.length === 0 ? getDidYouMeanSuggestion(normQuery) : undefined;

  return {
    exactMatch,
    matches,
    didYouMean,
    isAmbiguous,
    ambiguousMessage
  };
}

/**
 * Get items by category
 */
export function getItemsByCategory(category: CategoryFilterType): WasteItem[] {
  if (category === 'All') return wasteData;
  return wasteData.filter((i) => i.category === category);
}

/**
 * Find exact item by name or id
 */
export function findItemByNameOrId(identifier: string): WasteItem | undefined {
  const norm = normalizeQuery(identifier);
  return wasteData.find(
    (item) =>
      item.id.toLowerCase() === norm ||
      normalizeQuery(item.name) === norm
  );
}

/**
 * Session Recent Searches Helper
 */
const RECENT_KEY = 'ecosort_recent_items';

export function getRecentSearches(): WasteItem[] {
  try {
    const raw = sessionStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const ids: string[] = JSON.parse(raw);
    return ids.map((id) => wasteData.find((i) => i.id === id)).filter(Boolean) as WasteItem[];
  } catch {
    return [];
  }
}

export function addRecentSearch(item: WasteItem) {
  try {
    const existing = getRecentSearches();
    const updated = [item, ...existing.filter((i) => i.id !== item.id)].slice(0, 5);
    sessionStorage.setItem(RECENT_KEY, JSON.stringify(updated.map((i) => i.id)));
  } catch {
    // Ignore storage errors
  }
}

export function clearRecentSearches() {
  try {
    sessionStorage.removeItem(RECENT_KEY);
  } catch {
    // Ignore
  }
}
