import { searchWasteItems } from './searchEngine';

const testCases = [
  "plastic bottle",
  "BATTERY",
  "   banana   ",
  "pet bottle",
  "plastic",
  "charger",
  "paper",
  "glass",
  "kela",
  "raddi",
  "xyz123unknown"
];

console.log("=== EXECUTING SEARCH ENGINE VERIFICATION SUITE ===");

let passed = 0;
let failed = 0;

testCases.forEach((query) => {
  const res = searchWasteItems(query);
  const matchCount = res.matches.length;
  const topMatch = res.exactMatch ? res.exactMatch.name : 'NO MATCH';

  console.log(`Query: "${query}" -> Top Match: [${topMatch}] (${matchCount} matches)`);
  if (query.includes("xyz123")) {
    if (matchCount === 0) passed++; else failed++;
  } else {
    if (matchCount > 0) passed++; else failed++;
  }
});

console.log(`\nResults: ${passed} PASSED, ${failed} FAILED out of ${testCases.length} tests.`);

