import { WasteItem } from '../data/wasteData';
import { findItemByNameOrId, searchWasteItems } from './searchEngine';

/**
 * Maps what the image model sees (ImageNet class names, e.g. "cellular telephone, cellular phone")
 * to an item in the EcoSort dataset. Order matters: more specific patterns first.
 */
const LABEL_TO_ITEM: [RegExp, string][] = [
  // E-waste
  [/cellular telephone|cellphone|mobile phone|dial telephone|pay-phone/, 'Mobile Phone'],
  [/hand-held computer|ipad|tablet/, 'Tablet'],
  [/laptop|notebook computer/, 'Laptop'],
  [/desktop computer/, 'Desktop Computer'],
  [/monitor|screen, crt|crt screen/, 'Monitor'],
  [/television/, 'Television'],
  [/computer keyboard|keypad|typewriter keyboard/, 'Keyboard'],
  [/computer mouse|\bmouse\b/, 'Mouse'],
  [/remote control/, 'Remote Control'],
  [/joystick|game controller/, 'Gaming Controller'],
  [/ipod/, 'MP3 Player'],
  [/printer|photocopier/, 'Printer'],
  [/modem/, 'Modem'],
  [/hard disc|hard disk/, 'External Hard Drive'],
  [/loudspeaker|speaker unit/, 'Computer Speaker'],
  [/digital watch/, 'Smartwatch'],
  [/digital clock/, 'Digital Clock'],
  [/reflex camera|polaroid camera|\bcamera\b/, 'Digital Camera'],
  [/hand blower|blow dryer|hair dryer/, 'Hair Dryer'],
  [/electric fan/, 'Small Fan'],
  [/refrigerator|icebox/, 'Refrigerator'],
  [/washer, automatic washer|washing machine/, 'Washing Machine'],
  [/microwave/, 'Microwave Oven'],
  [/calculator/, 'Calculator'],
  // Hazardous
  [/pill bottle/, 'Expired Medicine'],
  [/syringe/, 'Sharps Container'],
  [/band aid/, 'Used Bandage'],
  [/diaper|nappy/, 'Used Diaper'],
  [/lipstick|lotion|sunscreen|face powder/, 'Cosmetic Container'],
  [/hair spray/, 'Deodorant Container'],
  [/perfume/, 'Perfume Bottle'],
  // Recyclable
  [/water bottle|water jug/, 'Water Bottle'],
  [/pop bottle|soda bottle/, 'Soft Drink Bottle'],
  [/beer bottle|wine bottle|whiskey jug/, 'Glass Bottle'],
  [/beer glass|goblet|measuring cup/, 'Glass Container'],
  [/milk can|beer can|tin can/, 'Aluminium Can'],
  [/bucket|pail/, 'Plastic Bucket'],
  [/plastic bag/, 'Bag (Generic)'],
  [/frying pan|wok|caldron|saucepan|ladle|spatula/, 'Steel Utensil'],
  [/crate/, 'Plastic Crate'],
  // Dry
  [/carton/, 'Cardboard Box'],
  [/packet/, 'Snack Packet'],
  [/envelope/, 'Envelope'],
  [/paper towel|toilet tissue/, 'Tissue Paper'],
  [/book jacket|comic book|binder|menu|crossword/, 'Paper Book'],
  [/newspaper/, 'Newspaper'],
  [/ballpoint|fountain pen/, 'Marker'],
  [/rubber eraser/, 'Eraser'],
  [/pencil/, 'Pencil'],
  [/jersey|t-shirt|sweatshirt|cardigan|jean|sock|apron|stole/, 'Old Clothes'],
  [/sandal|running shoe|loafer|clog|cowboy boot/, 'Rubber Item'],
  [/broom/, 'Broom Waste'],
  [/toothbrush/, 'Toothbrush'],
  [/sponge/, 'Sponge'],
  // Wet
  [/banana/, 'Banana Peel'],
  [/granny smith|apple/, 'Apple Core'],
  [/orange/, 'Orange Peel'],
  [/lemon/, 'Lemon Peel'],
  [/pineapple/, 'Pineapple Peel'],
  [/pomegranate/, 'Pomegranate Peel'],
  [/strawberry/, 'Strawberry Top'],
  [/custard apple/, 'Custard Apple Seeds'],
  [/cucumber/, 'Cucumber Peel'],
  [/cauliflower/, 'Cauliflower Leaves'],
  [/broccoli/, 'Broccoli Stems'],
  [/head cabbage/, 'Cabbage Leaves'],
  [/mushroom|agaric/, 'Mushroom Stalks'],
  [/bell pepper/, 'Vegetable Leftovers'],
  [/zucchini|butternut squash|acorn squash|spaghetti squash/, 'Pumpkin Skin'],
  [/pizza/, 'Pizza Crust'],
  [/french loaf|bagel|pretzel/, 'Bread'],
  [/cheeseburger|hotdog|burrito|meat loaf|potpie|guacamole|carbonara|consomme|hot pot/, 'Cooked Food Leftovers'],
  [/espresso|coffee mug|cup/, 'Coffee Grounds'],
  [/teapot/, 'Used Tea Bags'],
  [/daisy|rose|sunflower|flower/, 'Flowers'],
  [/leaf|pot, flowerpot/, 'Garden Organic Waste'],
];

export interface ScanPrediction {
  label: string; // what the model saw, cleaned
  confidence: number; // 0..1
}

export interface ScanMatch {
  item: WasteItem;
  seenAs: string;
  confidence: number;
}

function cleanLabel(label: string): string {
  return label.split(',')[0].trim();
}

/** Turn raw model predictions into distinct EcoSort items, best first. */
export function matchPredictions(preds: ScanPrediction[]): ScanMatch[] {
  const out: ScanMatch[] = [];
  const seen = new Set<string>();
  for (const p of preds) {
    const lower = p.label.toLowerCase();
    let item: WasteItem | undefined;
    for (const [re, name] of LABEL_TO_ITEM) {
      if (re.test(lower)) {
        item = findItemByNameOrId(name);
        if (item) break;
      }
    }
    if (!item) {
      // Fall back to the normal search with each name the model gave
      for (const part of p.label.split(',')) {
        const res = searchWasteItems(part.trim());
        if (res.matches.length > 0) {
          item = res.matches[0];
          break;
        }
      }
    }
    if (item && !seen.has(item.id)) {
      seen.add(item.id);
      out.push({ item, seenAs: cleanLabel(p.label), confidence: p.confidence });
    }
  }
  return out;
}
