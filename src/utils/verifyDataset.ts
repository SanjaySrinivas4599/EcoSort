import { wasteData } from '../data/wasteData';

export function verifyDataset() {
  const errors: string[] = [];
  const categoriesCount = {
    Wet: 0,
    Dry: 0,
    Recyclable: 0,
    'E-Waste': 0,
    Hazardous: 0
  };

  if (!Array.isArray(wasteData) || wasteData.length < 40) {
    errors.push(`Dataset length is ${wasteData?.length}, expected at least 40.`);
  }

  wasteData.forEach((item, index) => {
    if (!item.id || typeof item.id !== 'string') {
      errors.push(`Item at index ${index} missing valid 'id'.`);
    }
    if (!item.name || typeof item.name !== 'string') {
      errors.push(`Item at index ${index} (${item.id}) missing valid 'name'.`);
    }
    if (!item.category || !['Wet', 'Dry', 'Recyclable', 'E-Waste', 'Hazardous'].includes(item.category)) {
      errors.push(`Item ${item.name} has invalid category '${item.category}'.`);
    } else {
      categoriesCount[item.category]++;
    }
    if (!Array.isArray(item.keywords) || item.keywords.length === 0) {
      errors.push(`Item ${item.name} has no valid keywords.`);
    }
    if (!item.description || item.description.length < 10) {
      errors.push(`Item ${item.name} has short or missing description.`);
    }
    if (!Array.isArray(item.instructions) || item.instructions.length < 2) {
      errors.push(`Item ${item.name} must have at least 2 disposal instructions.`);
    }
    if (!Array.isArray(item.dont) || item.dont.length < 1) {
      errors.push(`Item ${item.name} must have at least 1 'dont' guidance.`);
    }
  });

  return {
    valid: errors.length === 0,
    totalItems: wasteData.length,
    categoriesCount,
    errors
  };
}

// Log verification if run directly
const res = verifyDataset();
console.log('Dataset Verification Results:', JSON.stringify(res, null, 2));

