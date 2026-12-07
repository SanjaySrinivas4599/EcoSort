import { WasteItem, WasteCategory } from '../data/wasteData';
import { findItemByNameOrId } from './searchEngine';

/**
 * Maps what the image model sees (ImageNet class names, e.g. "notebook, notebook computer")
 * to an item in the EcoSort dataset. Only these explicit rules are used: no loose word search,
 * because labels like "space bar" would otherwise match unrelated items ("Chocolate Bar Wrapper").
 */
const LABEL_TO_ITEM: [RegExp, string][] = [
  // ---- E-waste: computers & accessories (a close-up of a laptop often reads as "space bar" / "keyboard")
  [/\blaptop\b|notebook computer|^notebook\b/, 'Laptop'],
  [/desktop computer/, 'Desktop Computer'],
  [/space bar|computer keyboard|typewriter keyboard|keypad/, 'Keyboard'],
  [/computer mouse|^mouse\b/, 'Mouse'],
  [/\bmonitor\b|screen, crt|crt screen|^screen\b|web site|website/, 'Monitor'],
  [/hand-held computer|hand-held pc/, 'Tablet'],
  [/cellular telephone|cellphone|mobile phone|dial telephone|pay-phone|pay-station/, 'Mobile Phone'],
  [/television/, 'Television'],
  [/printer|photocopier/, 'Printer'],
  [/modem/, 'Modem'],
  [/hard disc|hard disk/, 'External Hard Drive'],
  [/loudspeaker|speaker unit/, 'Bluetooth Speaker'],
  [/remote control/, 'Remote Control'],
  [/joystick/, 'Gaming Controller'],
  [/ipod|cassette player|tape player|cd player|radio\b/, 'MP3 Player'],
  [/digital watch/, 'Smartwatch'],
  [/digital clock/, 'Digital Clock'],
  [/reflex camera|polaroid camera|\bcamera\b|lens cap/, 'Digital Camera'],
  [/calculator|abacus/, 'Calculator'],
  [/hand blower|blow dryer|hair dryer/, 'Hair Dryer'],
  [/electric fan/, 'Small Fan'],
  [/refrigerator|icebox/, 'Refrigerator'],
  [/washer, automatic washer|washing machine|dishwasher/, 'Washing Machine'],
  [/microwave/, 'Microwave Oven'],
  [/electric switch|plug, wall plug|power plug/, 'Power Adapter'],
  // ---- Hazardous
  [/pill bottle/, 'Expired Medicine'],
  [/syringe/, 'Sharps Container'],
  [/band aid/, 'Used Bandage'],
  [/diaper|nappy/, 'Used Diaper'],
  [/lipstick|lotion|sunscreen|face powder/, 'Cosmetic Container'],
  [/hair spray/, 'Deodorant Container'],
  [/perfume/, 'Perfume Bottle'],
  // ---- Recyclable
  [/water bottle|water jug/, 'Water Bottle'],
  [/pop bottle|soda bottle/, 'Soft Drink Bottle'],
  [/beer bottle|wine bottle|whiskey jug/, 'Glass Bottle'],
  [/beer glass|goblet|measuring cup/, 'Glass Container'],
  [/milk can|beer can|tin can/, 'Aluminium Can'],
  [/bucket|pail/, 'Plastic Bucket'],
  [/plastic bag/, 'Bag (Generic)'],
  [/frying pan|wok|caldron|saucepan|ladle|spatula/, 'Steel Utensil'],
  [/crate/, 'Plastic Crate'],
  // ---- Dry
  [/carton/, 'Cardboard Box'],
  [/packet/, 'Snack Packet'],
  [/envelope/, 'Envelope'],
  [/paper towel|toilet tissue/, 'Tissue Paper'],
  [/book jacket|comic book|binder|\bmenu\b|crossword/, 'Paper Book'],
  [/newspaper/, 'Newspaper'],
  [/ballpoint|fountain pen/, 'Marker'],
  [/rubber eraser/, 'Eraser'],
  [/pencil/, 'Pencil'],
  [/jersey|t-shirt|sweatshirt|cardigan|\bjean\b|\bsock\b|apron|stole/, 'Old Clothes'],
  [/sandal|running shoe|loafer|clog|cowboy boot/, 'Rubber Item'],
  [/broom/, 'Broom Waste'],
  [/toothbrush/, 'Toothbrush'],
  [/sponge/, 'Sponge'],
  // ---- Wet
  [/banana/, 'Banana Peel'],
  [/granny smith|\bapple\b/, 'Apple Core'],
  [/^orange\b/, 'Orange Peel'],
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
  [/espresso|coffee mug|\bcup\b/, 'Coffee Grounds'],
  [/teapot/, 'Used Tea Bags'],
  [/daisy|\brose\b|sunflower/, 'Flowers'],
];

export interface ScanPrediction {
  label: string; // what the model saw
  confidence: number; // 0..1
}

export interface ScanMatch {
  item: WasteItem;
  seenAs: string;
  /** Combined probability of every model guess that points to this item */
  confidence: number;
  /** Combined probability for the item's whole bin */
  categoryConfidence: number;
}

const itemCache = new Map<string, WasteItem | undefined>();
function itemNamed(name: string): WasteItem | undefined {
  if (!itemCache.has(name)) itemCache.set(name, findItemByNameOrId(name));
  return itemCache.get(name);
}

export function mapLabel(label: string): WasteItem | undefined {
  const lower = label.toLowerCase();
  for (const [re, name] of LABEL_TO_ITEM) {
    if (re.test(lower)) {
      const item = itemNamed(name);
      if (item) return item;
    }
  }
  return undefined;
}

/**
 * Turn the model's top guesses into EcoSort items.
 * Guesses are pooled: a laptop photo that reads as "space bar 30% + notebook 25% + laptop 20% + mouse 5%"
 * gives E-Waste 80%, and the item shown is the strongest one inside that bin (Laptop beats Keyboard
 * when both appear, because a keyboard guess on a laptop photo is the laptop's own keyboard).
 */
export function matchPredictions(preds: ScanPrediction[]): ScanMatch[] {
  const byItem = new Map<string, { item: WasteItem; score: number; seenAs: string }>();
  const byCategory = new Map<WasteCategory, number>();

  for (const p of preds) {
    const item = mapLabel(p.label);
    if (!item) continue;
    const prev = byItem.get(item.id);
    if (prev) prev.score += p.confidence;
    else byItem.set(item.id, { item, score: p.confidence, seenAs: p.label.split(',')[0].trim() });
    byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + p.confidence);
  }
  if (byItem.size === 0) return [];

  // Whole devices win over their own parts when both are seen
  const laptop = [...byItem.values()].find((m) => m.item.name === 'Laptop');
  if (laptop) {
    for (const part of ['Keyboard', 'Mouse', 'Monitor']) {
      const m = [...byItem.values()].find((x) => x.item.name === part);
      if (m) {
        laptop.score += m.score;
        byItem.delete(m.item.id);
      }
    }
  }

  return [...byItem.values()]
    .map((m) => ({
      item: m.item,
      seenAs: m.seenAs,
      confidence: Math.min(1, m.score),
      categoryConfidence: Math.min(1, byCategory.get(m.item.category) ?? m.score),
    }))
    .sort((a, b) => b.categoryConfidence - a.categoryConfidence || b.confidence - a.confidence);
}
