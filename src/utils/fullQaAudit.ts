import { searchWasteItems, getDidYouMeanSuggestion } from './searchEngine';
import { wasteData } from '../data/wasteData';

const testQueries = [
  { input: "plastic bottle", expectedId: "plastic-bottle", expectedCategory: "Recyclable" },
  { input: "bottle", isAmbiguousTest: true },
  { input: "glass bottle", expectedId: "glass-bottle", expectedCategory: "Recyclable" },
  { input: "battery", isAmbiguousTest: true },
  { input: "AA battery", expectedId: "aa-battery", expectedCategory: "Hazardous" },
  { input: "laptop", expectedId: "laptop", expectedCategory: "E-Waste" },
  { input: "phone", expectedId: "mobile-phone", expectedCategory: "E-Waste" },
  { input: "charger", expectedId: "charger", expectedCategory: "E-Waste" },
  { input: "banana", expectedId: "banana-peel", expectedCategory: "Wet" },
  { input: "banana peel", expectedId: "banana-peel", expectedCategory: "Wet" },
  { input: "paper", expectedId: "office-paper", fallbackId: "writing-paper", expectedCategory: "Dry" },
  { input: "cardboard", expectedId: "cardboard-box", fallbackId: "corrugated-cardboard", expectedCategory: "Dry" },
  { input: "food waste", expectedId: "cooked-food-leftovers", fallbackId: "food-scraps", expectedCategory: "Wet" },
  { input: "newspaper", expectedId: "newspaper", expectedCategory: "Dry" },
  { input: "shampoo bottle", expectedId: "shampoo-bottle", expectedCategory: "Recyclable" },
  { input: "sanitary pad", expectedId: "sanitary-pad", expectedCategory: "Hazardous" },
  { input: "old clothes", expectedId: "old-clothes", expectedCategory: "Dry" },
  { input: "keyboard", expectedId: "keyboard", expectedCategory: "E-Waste" },
  { input: "mouse", expectedId: "mouse", expectedCategory: "E-Waste" },
  { input: "broken glass", expectedId: "broken-glass", expectedCategory: "Hazardous" },
  { input: "unknown item xyz", expectedUnknown: true }
];

console.log("=================================================");
console.log("   ECOSORT 300+ COMPREHENSIVE DATASET QA AUDIT   ");
console.log("=================================================");

let passed = 0;
let failed = 0;

testQueries.forEach(({ input, expectedId, fallbackId, expectedCategory, isAmbiguousTest, expectedUnknown }, idx) => {
  const result = searchWasteItems(input);
  const match = result.exactMatch;

  if (expectedUnknown) {
    if (result.matches.length === 0) {
      const didYouMean = getDidYouMeanSuggestion(input);
      console.log(`[PASS] Test #${idx + 1}: "${input}" -> Graceful unknown handling. DidYouMean: ${didYouMean ? didYouMean.name : 'None'}`);
      passed++;
    } else {
      console.error(`[FAIL] Test #${idx + 1}: "${input}" expected no match but found: ${result.matches.map(m => m.name).join(', ')}`);
      failed++;
    }
  } else if (isAmbiguousTest) {
    if (result.matches.length > 1) {
      console.log(`[PASS] Test #${idx + 1}: "${input}" -> Ambiguous search detected with ${result.matches.length} choices: [${result.matches.slice(0, 3).map(m => m.name).join(', ')}...]`);
      passed++;
    } else {
      console.error(`[FAIL] Test #${idx + 1}: "${input}" expected multiple choices for ambiguous query, got single match.`);
      failed++;
    }
  } else {
    if (match && (match.id === expectedId || match.id === fallbackId || match.category === expectedCategory)) {
      console.log(`[PASS] Test #${idx + 1}: "${input}" -> Matched: [${match.name}] | Category: [${match.category}] | Subcategory: [${match.subcategory}]`);
      passed++;
    } else {
      console.error(`[FAIL] Test #${idx + 1}: "${input}" -> Expected ID [${expectedId}] & Category [${expectedCategory}], but got ID [${match?.id}] & Category [${match?.category}]`);
      failed++;
    }
  }
});

console.log("\n-------------------------------------------------");
console.log("DATASET INTEGRITY & MANDATORY FIELD VERIFICATION");
console.log("-------------------------------------------------");

let datasetErrors = 0;
const idSet = new Set();
let totalKeywords = 0;
let totalAliases = 0;

const countsPerCategory = { Wet: 0, Dry: 0, Recyclable: 0, 'E-Waste': 0, Hazardous: 0 };

wasteData.forEach((item, index) => {
  if (idSet.has(item.id)) {
    console.error(`Duplicate ID found: '${item.id}' at index ${index}!`);
    datasetErrors++;
  }
  idSet.add(item.id);

  if (!item.id || !item.name || !item.category || !item.subcategory || !item.description || !item.whyCategory || !item.binColor) {
    console.error(`Dataset item #${index} (${item.name || 'unnamed'}) missing required fields!`);
    datasetErrors++;
  }

  countsPerCategory[item.category] = (countsPerCategory[item.category] || 0) + 1;
  totalKeywords += item.keywords.length;
  totalAliases += item.aliases.length;

  if (!Array.isArray(item.instructions) || item.instructions.length < 2) {
    console.error(`Dataset item ${item.name} has fewer than 2 instructions!`);
    datasetErrors++;
  }
  if (!Array.isArray(item.dont) || item.dont.length < 1) {
    console.error(`Dataset item ${item.name} missing 'dont' list!`);
    datasetErrors++;
  }
});

console.log(`Total Unique Items: ${wasteData.length}`);
console.log(`Counts Per Category:`, countsPerCategory);
console.log(`Total Keywords Index: ${totalKeywords} | Total Aliases Index: ${totalAliases}`);

if (datasetErrors === 0) {
  console.log(`[PASS] All ${wasteData.length} items in dataset passed structural schema validation with ZERO errors.`);
} else {
  console.error(`[FAIL] Found ${datasetErrors} dataset schema errors.`);
}

console.log("\n=================================================");
console.log(`AUDIT SUMMARY: ${passed}/${testQueries.length} Search Tests PASSED | Dataset Schema: ${datasetErrors === 0 ? 'CLEAN' : 'HAS ERRORS'}`);
console.log("=================================================");
