export type WasteCategory = 'Wet' | 'Dry' | 'Recyclable' | 'E-Waste' | 'Hazardous';

export interface WasteItem {
  id: string;
  name: string;
  category: WasteCategory;
  subcategory: string;
  keywords: string[];
  aliases: string[];
  description: string;
  whyCategory: string;
  instructions: string[];
  dont: string[];
  icon: string;
  binColor: string;
  badgeBg: string;
  badgeText: string;
  isAmbiguous?: boolean;
  ambiguousOptions?: string[];
}

/** Display label for a category: "Wet Waste", "E-Waste" (never "E-Waste Waste"). */
export function categoryLabel(category: WasteCategory): string {
  return category === 'E-Waste' ? 'E-Waste' : `${category} Waste`;
}

export const wasteData: WasteItem[] = [
  {
    "id": "banana-peel",
    "name": "Banana Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "banana peel",
      "banana",
      "kela",
      "kela chilka"
    ],
    "aliases": [
      "banana skin",
      "kela skin"
    ],
    "icon": "🍌",
    "description": "Organic fruit skin rich in potassium and nitrogen.",
    "whyCategory": "Wet waste because it is 100% organic and biodegrades naturally into nutrient-rich compost.",
    "instructions": [
      "Dispose directly into the Green (Wet) waste bin.",
      "Ideal for home composting pits or municipal organic processing."
    ],
    "dont": [
      "Do not throw inside non-biodegradable plastic bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "apple-core",
    "name": "Apple Core",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "apple core",
      "apple",
      "seb",
      "fruit scrap"
    ],
    "aliases": [
      "apple leftovers",
      "seb ka beej"
    ],
    "icon": "🍎",
    "description": "Fibrous leftover core of an apple.",
    "whyCategory": "Wet waste as it breaks down rapidly in natural soil environments.",
    "instructions": [
      "Place in the Green organic waste bin.",
      "Can be directly added to vermicompost or backyard soil."
    ],
    "dont": [
      "Do not wrap in aluminum foil before discarding."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "apple-peel",
    "name": "Apple Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "apple peel",
      "apple skin",
      "seb chilka"
    ],
    "aliases": [
      "peeled apple skin"
    ],
    "icon": "🍏",
    "description": "Thin outer skin of apples removed during preparation.",
    "whyCategory": "Organic kitchen waste suitable for wet waste collection.",
    "instructions": [
      "Add to green bin or compost bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry recyclables."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "orange-peel",
    "name": "Orange Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "orange peel",
      "santara chilka",
      "citrus peel",
      "orange skin"
    ],
    "aliases": [
      "orange rind",
      "citrus scrap"
    ],
    "icon": "🍊",
    "description": "Citrus rind packed with natural oils and aroma.",
    "whyCategory": "Biodegradable fruit scrap that enriches organic waste compost.",
    "instructions": [
      "Deposit in your Green wet waste bin.",
      "Can be dried for natural eco-enzymes."
    ],
    "dont": [
      "Avoid putting excessive citrus in worm composting bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "lemon-peel",
    "name": "Lemon Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "lemon peel",
      "nimbu chilka",
      "citrus waste"
    ],
    "aliases": [
      "lemon rind",
      "squeezed lemon"
    ],
    "icon": "🍋",
    "description": "Squeezed lemon rinds from cooking or juice preparation.",
    "whyCategory": "Wet organic scrap appropriate for wet bin disposal.",
    "instructions": [
      "Place in wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in plastic wrappers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "lime-peel",
    "name": "Lime Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "lime peel",
      "green lemon peel",
      "kacha nimbu chilka"
    ],
    "aliases": [
      "lime rind"
    ],
    "icon": "🍋",
    "description": "Lime outer rinds after juice extraction.",
    "whyCategory": "Biodegradable organic matter.",
    "instructions": [
      "Dispose in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw into dry paper bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "mango-peel",
    "name": "Mango Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "mango peel",
      "aam chilka",
      "mango skin"
    ],
    "aliases": [
      "mango rind"
    ],
    "icon": "🥭",
    "description": "Fibrous outer skin of mangoes.",
    "whyCategory": "Organic fruit waste that decomposes quickly.",
    "instructions": [
      "Discard into green compost bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "mango-seed",
    "name": "Mango Seed",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "mango seed",
      "aam gutli",
      "mango pit",
      "mango kernel"
    ],
    "aliases": [
      "aam ki gutli"
    ],
    "icon": "🥭",
    "description": "Hard inner seed pit of mangoes.",
    "whyCategory": "Organic waste, though heavy, it eventually breaks down naturally.",
    "instructions": [
      "Place in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn seeds in open fires."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "watermelon-rind",
    "name": "Watermelon Rind",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "watermelon rind",
      "tarbooz chilka",
      "melon skin"
    ],
    "aliases": [
      "tarbuj chilka"
    ],
    "icon": "🍉",
    "description": "Moist thick rind of watermelons.",
    "whyCategory": "High water content organic fruit waste.",
    "instructions": [
      "Chop into smaller pieces if composting; place in Green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Drain excess liquid before putting into indoor bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "papaya-peel",
    "name": "Papaya Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "papaya peel",
      "papita chilka",
      "papaya skin"
    ],
    "aliases": [
      "papita skin"
    ],
    "icon": "🍈",
    "description": "Soft organic peel of papaya fruit.",
    "whyCategory": "Decomposes very rapidly in compost bins.",
    "instructions": [
      "Deposit in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic cling wrap."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "papaya-seeds",
    "name": "Papaya Seeds",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "papaya seeds",
      "papita beej",
      "papaya seed scrap"
    ],
    "aliases": [
      "papita beej waste"
    ],
    "icon": "🍈",
    "description": "Black gelatinous seeds scraped from papayas.",
    "whyCategory": "Wet organic kitchen waste.",
    "instructions": [
      "Put directly into green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush down kitchen sink drains."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pineapple-peel",
    "name": "Pineapple Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "pineapple peel",
      "ananas chilka",
      "pineapple skin"
    ],
    "aliases": [
      "ananas skin"
    ],
    "icon": "🍍",
    "description": "Prickly outer rind of pineapples.",
    "whyCategory": "Fibrous organic plant waste.",
    "instructions": [
      "Place in green wet bin or compost pile.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave uncovered to avoid fruit flies."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pineapple-crown",
    "name": "Pineapple Crown",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "pineapple crown",
      "pineapple top",
      "ananas crown"
    ],
    "aliases": [
      "pineapple leaf top"
    ],
    "icon": "🍍",
    "description": "Leafy top crown sliced off pineapples.",
    "whyCategory": "Organic plant leaf scrap.",
    "instructions": [
      "Add to green organic waste bin or regrow in soil.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in plastic packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "guava-leftovers",
    "name": "Guava Leftovers",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "guava leftovers",
      "amrood scrap",
      "guava seeds"
    ],
    "aliases": [
      "amrud waste"
    ],
    "icon": "🍈",
    "description": "Remaining pulp, seeds, and skins of guavas.",
    "whyCategory": "Wet organic waste.",
    "instructions": [
      "Dispose in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry paper."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pomegranate-peel",
    "name": "Pomegranate Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "pomegranate peel",
      "anar chilka",
      "pomegranate rind"
    ],
    "aliases": [
      "anar rind"
    ],
    "icon": "🍎",
    "description": "Thick leathery rind of pomegranates.",
    "whyCategory": "Tannin-rich organic waste.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in dry recycling bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "grapes-waste",
    "name": "Grapes",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "grapes",
      "spoiled grapes",
      "angoor"
    ],
    "aliases": [
      "angoor waste"
    ],
    "icon": "🍇",
    "description": "Overripe or soft spoiled grapes.",
    "whyCategory": "High sugar organic waste.",
    "instructions": [
      "Put in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave sitting in open household containers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "grape-stems",
    "name": "Grape Stems",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "grape stems",
      "angoor dandi",
      "grape stalk"
    ],
    "aliases": [
      "angoor stem"
    ],
    "icon": "🍇",
    "description": "Woody green stalks left after eating grapes.",
    "whyCategory": "Biodegradable plant stems.",
    "instructions": [
      "Add to wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with plastic wrappers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "coconut-flesh",
    "name": "Coconut Flesh",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "coconut flesh",
      "nariyal malai",
      "spoiled coconut"
    ],
    "aliases": [
      "nariyal waste"
    ],
    "icon": "🥥",
    "description": "Leftover or spoiled coconut meat.",
    "whyCategory": "Organic food scrap that biodegrades naturally.",
    "instructions": [
      "Deposit in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw hard outer coconut shells into kitchen compost without crushing."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "coconut-scraps",
    "name": "Coconut Scraps",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "coconut scraps",
      "grated coconut waste",
      "nariyal chura"
    ],
    "aliases": [
      "squeezed coconut milk scrap"
    ],
    "icon": "🥥",
    "description": "Residue after squeezing coconut milk.",
    "whyCategory": "Biodegradable organic matter.",
    "instructions": [
      "Put in wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not let sit wet in dry bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "kiwi-skin",
    "name": "Kiwi Skin",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "kiwi skin",
      "kiwi peel",
      "fuzzy kiwi skin"
    ],
    "aliases": [
      "kiwi waste"
    ],
    "icon": "🥝",
    "description": "Fuzzy outer peel of kiwi fruits.",
    "whyCategory": "Organic fruit skin.",
    "instructions": [
      "Place in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry paper bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "melon-seeds",
    "name": "Melon Seeds",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "melon seeds",
      "muskmelon seeds",
      "kharbooza beej"
    ],
    "aliases": [
      "tarbooz beej"
    ],
    "icon": "🍉",
    "description": "Seeds scraped from muskmelons or watermelons.",
    "whyCategory": "Organic plant seeds.",
    "instructions": [
      "Add to compost bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pear-core",
    "name": "Pear Core",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "pear core",
      "pear waste",
      "nashpati core"
    ],
    "aliases": [
      "nashpati waste"
    ],
    "icon": "🍐",
    "description": "Leftover core and seeds of pears.",
    "whyCategory": "Biodegradable fruit scrap.",
    "instructions": [
      "Put in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "strawberry-top",
    "name": "Strawberry Top",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "strawberry top",
      "strawberry leaves",
      "berry stem"
    ],
    "aliases": [
      "strawberry cap"
    ],
    "icon": "🍓",
    "description": "Green leafy cap sliced off strawberries.",
    "whyCategory": "Organic leaf waste.",
    "instructions": [
      "Place in wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with plastic punnets."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "orange-pulp",
    "name": "Orange Pulp",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "orange pulp",
      "santara pulp",
      "juice pulp waste"
    ],
    "aliases": [
      "citrus pulp scrap"
    ],
    "icon": "🍊",
    "description": "Fibrous pulp left over after juicing oranges.",
    "whyCategory": "Organic fruit pulp.",
    "instructions": [
      "Deposit in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave uncovered."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "chikoo-peel",
    "name": "Chikoo Peel",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "chikoo peel",
      "sapota peel",
      "chikoo skin"
    ],
    "aliases": [
      "chiku chilka"
    ],
    "icon": "🥔",
    "description": "Thin brown skin peeled from sapotas.",
    "whyCategory": "Organic fruit peel.",
    "instructions": [
      "Place in wet organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "custard-apple-seeds",
    "name": "Custard Apple Seeds",
    "category": "Wet",
    "subcategory": "Fruit Waste",
    "keywords": [
      "custard apple seeds",
      "sitaphal beej",
      "custard apple scrap"
    ],
    "aliases": [
      "sitafal seed"
    ],
    "icon": "🍈",
    "description": "Hard black seeds of custard apples.",
    "whyCategory": "Natural organic seeds.",
    "instructions": [
      "Dispose in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn in indoor fireplaces."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "potato-peel",
    "name": "Potato Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "potato peel",
      "aalu chilka",
      "potato skin",
      "veggie peel"
    ],
    "aliases": [
      "aloo chilka"
    ],
    "icon": "🥔",
    "description": "Thin skin of potatoes peeled during meal preparation.",
    "whyCategory": "Starchy organic vegetable waste ideal for composting.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw inside plastic carry bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "onion-peel",
    "name": "Onion Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "onion peel",
      "pyaz chilka",
      "onion skin"
    ],
    "aliases": [
      "pyaaz chilka"
    ],
    "icon": "🧅",
    "description": "Dry papery outer skin of onions.",
    "whyCategory": "Biodegradable plant matter.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn indoors."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "garlic-peel",
    "name": "Garlic Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "garlic peel",
      "lahsun chilka",
      "garlic skin"
    ],
    "aliases": [
      "lehsun skin"
    ],
    "icon": "🧄",
    "description": "Light outer papery skin of garlic cloves.",
    "whyCategory": "Organic vegetable scrap.",
    "instructions": [
      "Put in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry paper stacks."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "carrot-peel",
    "name": "Carrot Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "carrot peel",
      "gajar chilka",
      "carrot skin"
    ],
    "aliases": [
      "gajar skin"
    ],
    "icon": "🥕",
    "description": "Outer shavings from peeled carrots.",
    "whyCategory": "Nutrient-rich organic vegetable waste.",
    "instructions": [
      "Place in wet organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in plastic wrappers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "beetroot-peel",
    "name": "Beetroot Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "beetroot peel",
      "chukandar chilka",
      "beet skin"
    ],
    "aliases": [
      "beetroot skin"
    ],
    "icon": "🍠",
    "description": "Purple skins peeled from beetroots.",
    "whyCategory": "Organic vegetable waste.",
    "instructions": [
      "Put in green wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not allow liquid dye to soak dry recyclable paper."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cucumber-peel",
    "name": "Cucumber Peel",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "cucumber peel",
      "kheera chilka",
      "cucumber skin"
    ],
    "aliases": [
      "khira skin"
    ],
    "icon": "🥒",
    "description": "Green outer skin shaved from cucumbers.",
    "whyCategory": "High water content vegetable organic scrap.",
    "instructions": [
      "Dispose in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not seal tightly in non-breathable plastic bags for days."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "tomato-scraps",
    "name": "Tomato Scraps",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "tomato scraps",
      "tamatar waste",
      "spoiled tomato"
    ],
    "aliases": [
      "tamatar pulp"
    ],
    "icon": "🍅",
    "description": "Overripe, mushy, or sliced stems of tomatoes.",
    "whyCategory": "Soft organic kitchen waste.",
    "instructions": [
      "Place in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Drain excess juice before putting in indoor bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cabbage-leaves",
    "name": "Cabbage Leaves",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "cabbage leaves",
      "patta gobhi waste",
      "outer cabbage leaf"
    ],
    "aliases": [
      "gobhi patta"
    ],
    "icon": "🥬",
    "description": "Tough outer leaves trimmed off cabbage heads.",
    "whyCategory": "Leafy vegetable organic waste.",
    "instructions": [
      "Put in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry paper packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cauliflower-leaves",
    "name": "Cauliflower Leaves",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "cauliflower leaves",
      "phool gobhi patta",
      "cauliflower stalk"
    ],
    "aliases": [
      "gobhi dandi"
    ],
    "icon": "🥦",
    "description": "Green leaves and thick stalks trimmed from cauliflower.",
    "whyCategory": "Organic vegetable waste.",
    "instructions": [
      "Chop stalks and add to green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry trash bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "broccoli-stems",
    "name": "Broccoli Stems",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "broccoli stems",
      "broccoli stalk",
      "broccoli waste"
    ],
    "aliases": [
      "green broccoli stem"
    ],
    "icon": "🥦",
    "description": "Tough lower stalks sliced off broccoli florets.",
    "whyCategory": "Fibrous organic vegetable matter.",
    "instructions": [
      "Deposit in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic wrap before binning."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "spinach-waste",
    "name": "Spinach Waste",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "spinach waste",
      "palak roots",
      "palak stems",
      "spoiled spinach"
    ],
    "aliases": [
      "palak waste"
    ],
    "icon": "🥬",
    "description": "Trimmed roots, yellow leaves, and stems of spinach.",
    "whyCategory": "Organic leafy green waste.",
    "instructions": [
      "Add to wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave wet leaves on dry paper recyclables."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "coriander-stems",
    "name": "Coriander Stems",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "coriander stems",
      "dhaniya dandi",
      "cilantro stems"
    ],
    "aliases": [
      "dhaniya roots"
    ],
    "icon": "🌿",
    "description": "Root ends and tough lower stems of fresh coriander.",
    "whyCategory": "Organic herb waste.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "curry-leaves-waste",
    "name": "Curry Leaves Waste",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "curry leaves waste",
      "kadi patta",
      "curry leaf stems"
    ],
    "aliases": [
      "kadipatta waste"
    ],
    "icon": "🌿",
    "description": "Used curry leaves and stems filtered from food.",
    "whyCategory": "Organic herb waste.",
    "instructions": [
      "Place in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry paper bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "vegetable-leftovers",
    "name": "Vegetable Leftovers",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "vegetable leftovers",
      "subzi waste",
      "cooked vegetable waste"
    ],
    "aliases": [
      "sabzi leftovers"
    ],
    "icon": "🥗",
    "description": "Uneaten cooked or raw mixed vegetable scraps.",
    "whyCategory": "Biodegradable kitchen food waste.",
    "instructions": [
      "Drain gravies and place solids in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pour liquid gravy directly into dry recycling."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pumpkin-skin",
    "name": "Pumpkin Skin",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "pumpkin skin",
      "kaddu chilka",
      "pumpkin peel"
    ],
    "aliases": [
      "kaddu skin"
    ],
    "icon": "🎃",
    "description": "Thick outer rind of pumpkin.",
    "whyCategory": "Organic vegetable scrap.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry paper waste."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pumpkin-seeds",
    "name": "Pumpkin Seeds",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "pumpkin seeds",
      "kaddu beej",
      "pumpkin seed scrap"
    ],
    "aliases": [
      "kaddu seed waste"
    ],
    "icon": "🎃",
    "description": "Fibrous pulp and seeds scraped from pumpkin core.",
    "whyCategory": "Nutrient-rich organic seeds.",
    "instructions": [
      "Add to compost or green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "bitter-gourd-waste",
    "name": "Bitter Gourd Waste",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "bitter gourd waste",
      "karela scrap",
      "bitter gourd seeds"
    ],
    "aliases": [
      "karela chilka"
    ],
    "icon": "🥒",
    "description": "Inner seeds and rough ridges peeled from bitter gourds.",
    "whyCategory": "Organic vegetable waste.",
    "instructions": [
      "Deposit in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "lady-finger-caps",
    "name": "Lady Finger Caps",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "lady finger caps",
      "bhindi top",
      "okra caps"
    ],
    "aliases": [
      "bhindi dandi"
    ],
    "icon": "🫛",
    "description": "Top stems and tail ends sliced off okra/bhindi.",
    "whyCategory": "Organic vegetable trimmings.",
    "instructions": [
      "Place in green wet waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in plastic pouches."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pea-pods",
    "name": "Pea Pods",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "pea pods",
      "matar chilka",
      "pea shells"
    ],
    "aliases": [
      "matar skin"
    ],
    "icon": "🫛",
    "description": "Empty green outer shells of green peas.",
    "whyCategory": "Fibrous organic vegetable pods.",
    "instructions": [
      "Put in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry paper bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "ginger-peels",
    "name": "Ginger Peels",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "ginger peels",
      "adrak chilka",
      "ginger skin"
    ],
    "aliases": [
      "adrak scrap"
    ],
    "icon": "ost",
    "description": "Scraped skin and knobby bits of fresh ginger.",
    "whyCategory": "Organic root scrap.",
    "instructions": [
      "Add to green wet bin or tea compost.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw into plastic recycling."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "radish-tops",
    "name": "Radish Tops",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "radish tops",
      "mooli patta",
      "radish leaves"
    ],
    "aliases": [
      "mooli green waste"
    ],
    "icon": "🥕",
    "description": "Leafy green tops sliced off radishes.",
    "whyCategory": "Organic leafy vegetable waste.",
    "instructions": [
      "Place in green wet waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave in dry paper containers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "mushroom-stalks",
    "name": "Mushroom Stalks",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "mushroom stalks",
      "mushroom stem",
      "spoiled mushroom"
    ],
    "aliases": [
      "khumb scrap"
    ],
    "icon": "🍄",
    "description": "Tough lower stems sliced from button mushrooms.",
    "whyCategory": "Organic fungal waste.",
    "instructions": [
      "Deposit in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in plastic trays."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "drumstick-skins",
    "name": "Drumstick Skins",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "drumstick skins",
      "sahjan scrap",
      "chewed drumstick fiber"
    ],
    "aliases": [
      "drumstick fibrous waste"
    ],
    "icon": "🫛",
    "description": "Fibrous outer peels or chewed fibers of moringa drumsticks.",
    "whyCategory": "Organic fibrous vegetable scrap.",
    "instructions": [
      "Place in green wet waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in toilet."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "mint-stems",
    "name": "Mint Stems",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "mint stems",
      "pudina dandi",
      "mint stalk"
    ],
    "aliases": [
      "pudina stems"
    ],
    "icon": "🌿",
    "description": "Tough stems left after plucking mint leaves.",
    "whyCategory": "Organic herb stalks.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry paper."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "eggplant-stems",
    "name": "Eggplant Stems",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "eggplant stems",
      "baingan dandi",
      "brinjal cap"
    ],
    "aliases": [
      "baingan top"
    ],
    "icon": "🍆",
    "description": "Green prickly cap and stem sliced from brinjal/eggplants.",
    "whyCategory": "Organic vegetable cap.",
    "instructions": [
      "Place in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic recycling."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "chili-tops",
    "name": "Chili Tops",
    "category": "Wet",
    "subcategory": "Vegetable Waste",
    "keywords": [
      "chili tops",
      "mirchi dandi",
      "green chili stem"
    ],
    "aliases": [
      "mirch top"
    ],
    "icon": "🌶️",
    "description": "Green stem caps plucked off chili peppers.",
    "whyCategory": "Organic spice stem.",
    "instructions": [
      "Add to green wet waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in paper bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cooked-rice",
    "name": "Cooked Rice",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "cooked rice",
      "leftover rice",
      "chawal",
      "bhaat"
    ],
    "aliases": [
      "bhaat waste",
      "rice leftovers"
    ],
    "icon": "🍚",
    "description": "Leftover cooked white or brown rice.",
    "whyCategory": "Starchy organic food scrap that decomposes rapidly.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry cardboard or paper packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cooked-food-leftovers",
    "name": "Cooked Food Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "cooked food leftovers",
      "leftover food",
      "khana waste",
      "spoiled meal"
    ],
    "aliases": [
      "cooked meal scrap"
    ],
    "icon": "🍲",
    "description": "Uneaten cooked home meals or restaurant food.",
    "whyCategory": "Wet food waste suitable for daily municipal organic collection.",
    "instructions": [
      "Drain gravy liquids and deposit solid food in Green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dispose inside unsealed plastic bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "bread-waste",
    "name": "Bread",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "bread",
      "stale bread",
      "pav",
      "bread crust"
    ],
    "aliases": [
      "stale pav",
      "bread slice scrap"
    ],
    "icon": "🍞",
    "description": "Stale, dry, or moldy bread slices.",
    "whyCategory": "Bakery food product that biodegrades naturally.",
    "instructions": [
      "Remove plastic bag and place bread in Green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic bread wrapper into wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "chapati-leftovers",
    "name": "Chapati Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "chapati leftovers",
      "roti waste",
      "stale chapati",
      "phulka leftovers"
    ],
    "aliases": [
      "stale roti",
      "chapati pieces"
    ],
    "icon": "🫓",
    "description": "Dry or leftover Indian flatbreads.",
    "whyCategory": "Wheat flour organic food waste.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw silver foil wrappers into the wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "roti-leftovers",
    "name": "Roti Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "roti leftovers",
      "stale roti",
      "roti scrap",
      "naan leftovers"
    ],
    "aliases": [
      "leftover paratha",
      "stale naan"
    ],
    "icon": "🫓",
    "description": "Uneaten or stale rotis, parathas, or naans.",
    "whyCategory": "Biodegradable grain food waste.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove aluminum foil before discarding."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pasta-leftovers",
    "name": "Pasta Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "pasta leftovers",
      "cooked pasta",
      "spoiled pasta"
    ],
    "aliases": [
      "pasta scrap"
    ],
    "icon": "🍝",
    "description": "Uneaten cooked pasta or macaroni meals.",
    "whyCategory": "Grain-based organic food waste.",
    "instructions": [
      "Deposit in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw disposable plastic cutlery into wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "noodles-leftovers",
    "name": "Noodles Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "noodles leftovers",
      "chowmein waste",
      "maggi leftovers"
    ],
    "aliases": [
      "cooked maggi waste"
    ],
    "icon": "🍜",
    "description": "Uneaten cooked instant noodles or chowmein.",
    "whyCategory": "Organic cooked food waste.",
    "instructions": [
      "Place in green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Plastic noodle wrappers belong in Dry/Recyclable waste."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "idli-leftovers",
    "name": "Idli Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "idli leftovers",
      "stale idli",
      "idli scrap"
    ],
    "aliases": [
      "spoiled idli"
    ],
    "icon": "🥟",
    "description": "Leftover steamed rice cakes.",
    "whyCategory": "Fermented rice & lentil organic food scrap.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic takeaway containers into wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "dosa-leftovers",
    "name": "Dosa Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "dosa leftovers",
      "stale dosa",
      "dosa scrap"
    ],
    "aliases": [
      "spoiled dosa"
    ],
    "icon": "🥞",
    "description": "Uneaten crepes made of rice-lentil batter.",
    "whyCategory": "Biodegradable food product.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Separate aluminum foil before binning."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "upma-leftovers",
    "name": "Upma Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "upma leftovers",
      "semolina waste",
      "rava upma waste"
    ],
    "aliases": [
      "stale upma"
    ],
    "icon": "🍲",
    "description": "Cooked semolina breakfast leftovers.",
    "whyCategory": "Organic cooked grain food.",
    "instructions": [
      "Put in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with dry paper packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "sambar-leftovers",
    "name": "Sambar Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "sambar leftovers",
      "sambar liquid waste",
      "dal soup waste"
    ],
    "aliases": [
      "leftover sambar"
    ],
    "icon": "🥣",
    "description": "Leftover lentil vegetable stew.",
    "whyCategory": "Wet organic liquid food scrap.",
    "instructions": [
      "Strain solids into green bin; pour liquid carefully into drain or wet bin per municipal rules.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pour oily liquids on dry paper streams."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "dal-leftovers",
    "name": "Dal Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "dal leftovers",
      "cooked dal",
      "pulse curry waste"
    ],
    "aliases": [
      "spoiled dal"
    ],
    "icon": "🥣",
    "description": "Leftover cooked lentils or curry.",
    "whyCategory": "Protein-rich wet organic waste.",
    "instructions": [
      "Deposit in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard plastic containers with liquid inside."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "food-scraps",
    "name": "Food Scraps",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "food scraps",
      "kitchen food waste",
      "plate scrapings"
    ],
    "aliases": [
      "plate leftover scrap"
    ],
    "icon": "🍽️",
    "description": "Mixed scrapings from dining plates after meals.",
    "whyCategory": "Biodegradable kitchen waste.",
    "instructions": [
      "Scrape directly into Green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not drop toothpicks or plastic straws into wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "poha-leftovers",
    "name": "Poha Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "poha leftovers",
      "stale poha",
      "flattened rice waste"
    ],
    "aliases": [
      "poha scrap"
    ],
    "icon": "🥣",
    "description": "Uneaten cooked flattened rice breakfast.",
    "whyCategory": "Grain food scrap.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard plastic cutlery in wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "puri-leftovers",
    "name": "Puri Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "puri leftovers",
      "stale puri",
      "fried bread waste"
    ],
    "aliases": [
      "puri scraps"
    ],
    "icon": "🫓",
    "description": "Leftover fried wheat puris.",
    "whyCategory": "Organic cooked bread waste.",
    "instructions": [
      "Deposit in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Separate plastic wrapping."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "khichdi-leftovers",
    "name": "Khichdi Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "khichdi leftovers",
      "stale khichdi",
      "rice lentil mash waste"
    ],
    "aliases": [
      "spoiled khichdi"
    ],
    "icon": "🍲",
    "description": "Uneaten cooked rice and lentil porridge.",
    "whyCategory": "Organic food scrap.",
    "instructions": [
      "Put in green wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pour gravy on paper recycling."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "biryani-leftovers",
    "name": "Biryani Leftovers",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "biryani leftovers",
      "stale biryani",
      "rice meat waste"
    ],
    "aliases": [
      "biryani scraps"
    ],
    "icon": "🍛",
    "description": "Leftover spiced rice or biryani scraps.",
    "whyCategory": "Cooked food waste.",
    "instructions": [
      "Place in green wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix plastic containers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "curd-waste",
    "name": "Curd Waste",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "curd waste",
      "spoiled dahi",
      "sour yogurt waste"
    ],
    "aliases": [
      "dahi scrap"
    ],
    "icon": "🥛",
    "description": "Spoiled or sour home curd/yogurt.",
    "whyCategory": "Dairy food waste.",
    "instructions": [
      "Deposit solid curd in wet bin; rinse container into drain.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard unrinsed plastic tubs."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cheese-rind",
    "name": "Cheese Rind",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "cheese rind",
      "cheese scrap",
      "spoiled cheese"
    ],
    "aliases": [
      "cheese edge waste"
    ],
    "icon": "🧀",
    "description": "Leftover or hard outer rind of natural cheese.",
    "whyCategory": "Organic dairy food waste.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Plastic cheese wrappers go to Dry packaging."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pizza-crust",
    "name": "Pizza Crust",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "pizza crust",
      "stale pizza",
      "leftover crust"
    ],
    "aliases": [
      "pizza edge scrap"
    ],
    "icon": "🍕",
    "description": "Uneaten doughy crusts of pizza.",
    "whyCategory": "Baked wheat food waste.",
    "instructions": [
      "Discard in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Greasy pizza boxes belong in Dry/Cardboard, not wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "cake-crumbs",
    "name": "Cake Crumbs",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "cake crumbs",
      "spoiled cake",
      "bakery scrap"
    ],
    "aliases": [
      "pastry waste"
    ],
    "icon": "🍰",
    "description": "Stale cake slices or crumbs.",
    "whyCategory": "Organic bakery scrap.",
    "instructions": [
      "Place in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove plastic cake base plates."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "sweets-scrap",
    "name": "Sweets Scrap",
    "category": "Wet",
    "subcategory": "Food Waste",
    "keywords": [
      "sweets scrap",
      "mithai waste",
      "stale halwa"
    ],
    "aliases": [
      "spoiled laddu"
    ],
    "icon": "🪔",
    "description": "Stale Indian sweets or dessert scraps.",
    "whyCategory": "Organic food waste.",
    "instructions": [
      "Deposit in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard plastic sweet box in wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "eggshells",
    "name": "Eggshells",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "eggshells",
      "egg shell",
      "anda chilka"
    ],
    "aliases": [
      "crushed eggshell"
    ],
    "icon": "🥚",
    "description": "Calcium carbonate shells of chicken or duck eggs.",
    "whyCategory": "Calcium carbonate organic poultry byproduct.",
    "instructions": [
      "Crush slightly and add to green wet bin or compost.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave unwashed in open indoor bins."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "tea-leaves",
    "name": "Tea Leaves",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "tea leaves",
      "used tea leaves",
      "chai patti"
    ],
    "aliases": [
      "chai patti waste"
    ],
    "icon": "☕",
    "description": "Used loose tea grounds remaining after brewing chai.",
    "whyCategory": "Organic plant leaf waste rich in nitrogen.",
    "instructions": [
      "Rinse off milk/sugar if composting; place in Green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic tea packaging into wet waste."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "used-tea-bags",
    "name": "Used Tea Bags",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "used tea bags",
      "tea bag",
      "dip tea bag"
    ],
    "aliases": [
      "tea dip bag"
    ],
    "icon": "☕",
    "description": "Paper or filter bags containing brewed tea.",
    "whyCategory": "Natural paper filter tea bags are organic wet waste.",
    "instructions": [
      "Remove staple pin if metal; place tea bag in Green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not compost synthetic plastic/nylon pyramid tea bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "coffee-grounds",
    "name": "Coffee Grounds",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "coffee grounds",
      "used coffee",
      "filter coffee waste"
    ],
    "aliases": [
      "coffee powder scrap"
    ],
    "icon": "☕",
    "description": "Spent coffee grounds from espresso or filter coffee.",
    "whyCategory": "Organic plant residue highly beneficial for soil compost.",
    "instructions": [
      "Put in green wet bin or mix directly into garden soil.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw single-use plastic coffee pods into wet waste."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "food-preparation-scraps",
    "name": "Food Preparation Scraps",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "food preparation scraps",
      "kitchen prep waste",
      "chopping board scraps"
    ],
    "aliases": [
      "meal prep waste"
    ],
    "icon": "🔪",
    "description": "Raw trimmings, stems, seeds, and skins gathered during cooking prep.",
    "whyCategory": "Raw organic plant material ideal for wet bins.",
    "instructions": [
      "Collect in kitchen green caddy and transfer to Green bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not include rubber bands or twist ties."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "spoiled-fruits",
    "name": "Spoiled Fruits",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "spoiled fruits",
      "rotten fruit",
      "moldy fruit"
    ],
    "aliases": [
      "rotten apple"
    ],
    "icon": "🍇",
    "description": "Overripe, decaying, or moldy fruits.",
    "whyCategory": "Fast-decomposing organic matter.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wrap in plastic before binning."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "spoiled-vegetables",
    "name": "Spoiled Vegetables",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "spoiled vegetables",
      "rotten veggies",
      "sadi hui sabzi"
    ],
    "aliases": [
      "rotten potato"
    ],
    "icon": "🥦",
    "description": "Decaying or moldy raw vegetables.",
    "whyCategory": "Organic plant matter.",
    "instructions": [
      "Discard in green wet waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic grocery bags in with spoiled veggies."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "meat-bones",
    "name": "Meat Bones",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "meat bones",
      "chicken bones",
      "mutton bones",
      "haddi"
    ],
    "aliases": [
      "haddi waste"
    ],
    "icon": "🍗",
    "description": "Cooked or raw animal meat bones.",
    "whyCategory": "Organic animal byproduct.",
    "instructions": [
      "Place in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dump loose in public areas."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "fish-bones",
    "name": "Fish Bones",
    "category": "Wet",
    "subcategory": "Kitchen Organics",
    "keywords": [
      "fish bones",
      "machli ka kaanta",
      "fish scale scrap"
    ],
    "aliases": [
      "fish kaanta"
    ],
    "icon": "🐟",
    "description": "Fish bones, heads, and scales from meal prep.",
    "whyCategory": "Biodegradable marine animal scrap.",
    "instructions": [
      "Wrap in small paper and place in green wet bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave unsealed indoors."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "dry-leaves",
    "name": "Dry Leaves",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "dry leaves",
      "sookhe patte",
      "fallen leaves"
    ],
    "aliases": [
      "brown leaves"
    ],
    "icon": "🍂",
    "description": "Fallen dry tree and plant leaves.",
    "whyCategory": "Carbon-rich organic garden waste perfect for composting.",
    "instructions": [
      "Bag in paper/organic sacks or add to compost bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never burn dry leaves outdoors."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "fresh-leaves",
    "name": "Fresh Leaves",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "fresh leaves",
      "hare patte",
      "green leaves"
    ],
    "aliases": [
      "green foliage"
    ],
    "icon": "🍃",
    "description": "Freshly trimmed green plant leaves.",
    "whyCategory": "Nitrogen-rich organic garden foliage.",
    "instructions": [
      "Place in green garden/wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with plastic pots."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "grass-clippings",
    "name": "Grass Clippings",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "grass clippings",
      "mown grass",
      "lawn grass waste"
    ],
    "aliases": [
      "cut grass"
    ],
    "icon": "🌱",
    "description": "Freshly mown lawn grass.",
    "whyCategory": "Fast-decomposing organic green matter.",
    "instructions": [
      "Deposit in green garden waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pack tightly in plastic bags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "small-plant-trimmings",
    "name": "Small Plant Trimmings",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "small plant trimmings",
      "pruned branches",
      "hedge cuttings"
    ],
    "aliases": [
      "garden trimmings"
    ],
    "icon": "✂️",
    "description": "Soft stems and small cuttings from garden pruning.",
    "whyCategory": "Organic plant foliage waste.",
    "instructions": [
      "Bundle neatly and place in garden wet waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not include plastic plant tags."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "flowers",
    "name": "Flowers",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "flowers",
      "pooja flowers",
      "phool",
      "garland flowers"
    ],
    "aliases": [
      "pooja phool"
    ],
    "icon": "🌸",
    "description": "Wilted bouquet or ceremonial worship flowers.",
    "whyCategory": "Organic floral matter that composts naturally.",
    "instructions": [
      "Remove plastic wrappers or metal foil before binning.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic flower wrappers into wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "fallen-flowers",
    "name": "Fallen Flowers",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "fallen flowers",
      "dropped flowers",
      "tree flowers"
    ],
    "aliases": [
      "fallen petals"
    ],
    "icon": "🌺",
    "description": "Petals and flowers dropped naturally from trees.",
    "whyCategory": "Biodegradable floral garden waste.",
    "instructions": [
      "Sweep up and place in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn in garden fires."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "small-twigs",
    "name": "Small Twigs",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "small twigs",
      "tree twigs",
      "stick waste"
    ],
    "aliases": [
      "thin branches"
    ],
    "icon": "🪵",
    "description": "Slender fallen or pruned tree twigs.",
    "whyCategory": "Woody organic garden waste.",
    "instructions": [
      "Snap into shorter lengths and place in green garden waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not bundle with synthetic plastic ropes."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "weeds",
    "name": "Weeds",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "weeds",
      "garden weeds",
      "uprooted grass"
    ],
    "aliases": [
      "uprooted weeds"
    ],
    "icon": "🌿",
    "description": "Uprooted garden weeds and wild plants.",
    "whyCategory": "Organic plant waste.",
    "instructions": [
      "Shake off soil and place in green garden bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Avoid composting weed seeds if home composting without high heat."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "garden-organic-waste",
    "name": "Garden Organic Waste",
    "category": "Wet",
    "subcategory": "Garden Waste",
    "keywords": [
      "garden organic waste",
      "yard waste",
      "mixed garden scrap"
    ],
    "aliases": [
      "yard trimmings"
    ],
    "icon": "🏡",
    "description": "Mixed leaves, stems, flowers, and soil-free garden residue.",
    "whyCategory": "Organic yard waste.",
    "instructions": [
      "Place in green garden waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not include stones, bricks, or plastic garden pots."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pet-food-leftovers",
    "name": "Pet Food Leftovers",
    "category": "Wet",
    "subcategory": "Pet Waste",
    "keywords": [
      "pet food leftovers",
      "dog food waste",
      "cat food waste"
    ],
    "aliases": [
      "dog food scrap"
    ],
    "icon": "🐶",
    "description": "Uneaten wet or dry pet food leftovers.",
    "whyCategory": "Organic animal food scrap.",
    "instructions": [
      "Dispose in green organic waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw metallic pet food cans in wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "animal-food-waste",
    "name": "Animal Food Waste",
    "category": "Wet",
    "subcategory": "Pet Waste",
    "keywords": [
      "animal food waste",
      "bird seed waste",
      "cattle feed scrap"
    ],
    "aliases": [
      "bird seed husk"
    ],
    "icon": "🦜",
    "description": "Discarded seeds, husks, and animal feed leftovers.",
    "whyCategory": "Organic feed waste.",
    "instructions": [
      "Put in green organic bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard plastic feed packaging in wet bin."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "pet-hair",
    "name": "Pet Hair",
    "category": "Wet",
    "subcategory": "Pet Waste",
    "keywords": [
      "pet hair",
      "dog fur",
      "cat hair"
    ],
    "aliases": [
      "brushed dog fur"
    ],
    "icon": "🐱",
    "description": "Fur brushed or shed from dogs, cats, or rabbits.",
    "whyCategory": "Natural keratin protein fiber that biodegrades naturally.",
    "instructions": [
      "Add to compost pit or place in green wet waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with synthetic nylon carpet fibers."
    ],
    "binColor": "Green Bin",
    "badgeBg": "bg-emerald-50",
    "badgeText": "text-emerald-800"
  },
  {
    "id": "office-paper",
    "name": "Office Paper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "office paper",
      "a4 paper",
      "printer paper",
      "xerox paper"
    ],
    "aliases": [
      "printout paper"
    ],
    "icon": "📄",
    "description": "Clean white printing and writing paper sheets.",
    "whyCategory": "Dry non-contaminated paper material ideal for dry collection.",
    "instructions": [
      "Keep clean and dry; place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not soil with wet food or liquid oil stains."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "writing-paper",
    "name": "Writing Paper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "writing paper",
      "ruled paper",
      "kaagaz",
      "loose paper sheet"
    ],
    "aliases": [
      "notepad paper"
    ],
    "icon": "📝",
    "description": "Ruled or plain paper sheets used for writing.",
    "whyCategory": "Dry non-soiled paper material.",
    "instructions": [
      "Keep dry and bundle into Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not crumple with wet food scraps."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "notebook",
    "name": "Notebook",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "notebook",
      "used book",
      "register",
      "rough book",
      "copy"
    ],
    "aliases": [
      "exercise book"
    ],
    "icon": "📓",
    "description": "Bound paper notebook or study register.",
    "whyCategory": "Dry paper products that belong in dry waste or recycling drives.",
    "instructions": [
      "Remove plastic covers or metal spiral bindings.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw laminated plastic covers into paper streams."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "newspaper",
    "name": "Newspaper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "newspaper",
      "old newspaper",
      "raddi",
      "newsprint"
    ],
    "aliases": [
      "akhbar"
    ],
    "icon": "📰",
    "description": "Printed daily newspaper pages.",
    "whyCategory": "Classic dry paper waste highly valuable for collection or raddiwalas.",
    "instructions": [
      "Stack neatly and place in Blue dry bin or give to paper aggregators.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not use food-soaked newspaper for recycling."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "magazine",
    "name": "Magazine",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "magazine",
      "glossy paper",
      "periodical",
      "journal"
    ],
    "aliases": [
      "glossy magazine"
    ],
    "icon": "📖",
    "description": "Glossy printed magazines and periodicals.",
    "whyCategory": "Dry paper matter suitable for dry waste sorting.",
    "instructions": [
      "Keep dry and place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wet glossy paper."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "brochure",
    "name": "Brochure",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "brochure",
      "pamphlet",
      "leaflet",
      "printed flyer"
    ],
    "aliases": [
      "advertising pamphlet"
    ],
    "icon": "📜",
    "description": "Folded paper marketing or information leaflets.",
    "whyCategory": "Dry paper waste.",
    "instructions": [
      "Place in Blue dry waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw with wet trash."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "flyer",
    "name": "Flyer",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "flyer",
      "paper handbill",
      "circular",
      "ad paper"
    ],
    "aliases": [
      "handbill paper"
    ],
    "icon": "📄",
    "description": "Single-sheet printed advertisement paper.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Put in dry paper collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not litter in public streets."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "envelope",
    "name": "Envelope",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "envelope",
      "paper envelope",
      "letter cover",
      "mail envelope"
    ],
    "aliases": [
      "post envelope"
    ],
    "icon": "✉️",
    "description": "Paper postal envelopes.",
    "whyCategory": "Dry paper container.",
    "instructions": [
      "Remove plastic window film if easy; place paper in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not include plastic bubble liners inside clean paper."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-receipt",
    "name": "Paper Receipt",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper receipt",
      "thermal receipt",
      "bill slip",
      "cash memo"
    ],
    "aliases": [
      "bill printout"
    ],
    "icon": "🧾",
    "description": "Small store or ATM paper receipts.",
    "whyCategory": "Dry paper scrap.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not put thermal receipt paper in compost bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-file",
    "name": "Paper File",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper file",
      "office file",
      "manila folder",
      "paper document holder"
    ],
    "aliases": [
      "document file"
    ],
    "icon": "📁",
    "description": "Thick paperboard document file cover.",
    "whyCategory": "Heavy dry paperboard.",
    "instructions": [
      "Remove metal clip fasteners; place paper file in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard with metal clips attached."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-folder",
    "name": "Paper Folder",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper folder",
      "cardstock folder",
      "presentation folder"
    ],
    "aliases": [
      "paper document folder"
    ],
    "icon": "📂",
    "description": "Cardstock paper folder for papers.",
    "whyCategory": "Dry paperboard product.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix plastic laminated folders with plain paper."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "printed-document",
    "name": "Printed Document",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "printed document",
      "printed report",
      "paper manuscript",
      "xerox pages"
    ],
    "aliases": [
      "report paper"
    ],
    "icon": "📄",
    "description": "Multi-page printed documents or reports.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Remove metal staples or plastic binder combs; put paper in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw metal staples loosely."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-poster",
    "name": "Paper Poster",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper poster",
      "wall poster",
      "chart paper poster"
    ],
    "aliases": [
      "wall chart paper"
    ],
    "icon": "🖼️",
    "description": "Paper wall poster or display sheet.",
    "whyCategory": "Dry paper sheet.",
    "instructions": [
      "Remove adhesive tape strips and deposit poster in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave heavy glue tape attached."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-calendar",
    "name": "Paper Calendar",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper calendar",
      "wall calendar",
      "desk calendar",
      "old calendar"
    ],
    "aliases": [
      "year calendar paper"
    ],
    "icon": "📅",
    "description": "Expired paper wall or table calendar.",
    "whyCategory": "Dry paper product.",
    "instructions": [
      "Remove metal wire spiral top; place paper pages in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Metal spiral wire belongs in metal scrap."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-book",
    "name": "Paper Book",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper book",
      "old book",
      "paperback book",
      "novel"
    ],
    "aliases": [
      "damaged book"
    ],
    "icon": "📚",
    "description": "Damaged or unusable paperback reading book.",
    "whyCategory": "Dry paper material (consider donating readable books before discarding).",
    "instructions": [
      "Donate readable books; place unreadable damaged paper books into Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw good books away if they can be reused."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paperback-book",
    "name": "Paperback Book",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paperback book",
      "softcover book",
      "reading book"
    ],
    "aliases": [
      "damaged paperback"
    ],
    "icon": "📘",
    "description": "Softcover paper reading book.",
    "whyCategory": "Dry paper matter.",
    "instructions": [
      "Place in Blue paper bin if unusable.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Donate if readable."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-wrapping",
    "name": "Paper Wrapping",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper wrapping",
      "wrapping paper",
      "gift paper wrapper"
    ],
    "aliases": [
      "gift wrap paper"
    ],
    "icon": "🎁",
    "description": "Plain paper gift or parcel wrapping.",
    "whyCategory": "Dry paper sheet.",
    "instructions": [
      "Place clean paper wrapping in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Metallic foil gift wraps go to dry non-recyclable trash."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-bag",
    "name": "Paper Bag",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper bag",
      "shopping paper bag",
      "brown paper bag"
    ],
    "aliases": [
      "grocery paper bag"
    ],
    "icon": "🛍️",
    "description": "Dry paper shopping carry bag.",
    "whyCategory": "Clean recyclable paper container.",
    "instructions": [
      "Fold flat and deposit in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw greasy food-stained paper bags in clean paper bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "parchment-paper",
    "name": "Parchment Paper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "parchment paper",
      "baking paper",
      "butter paper scrap"
    ],
    "aliases": [
      "used baking sheet"
    ],
    "icon": "📜",
    "description": "Used wax or silicone-coated baking paper.",
    "whyCategory": "Soiled coated paper.",
    "instructions": [
      "Discard in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not put wax-coated paper in clean recycling."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-napkin",
    "name": "Paper Napkin",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "paper napkin",
      "tissue napkin",
      "table paper napkin"
    ],
    "aliases": [
      "used napkin"
    ],
    "icon": "🧻",
    "description": "Uncontaminated dry paper napkin.",
    "whyCategory": "Dry paper tissue.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Soiled oily napkins go to Wet waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "tissue-paper",
    "name": "Tissue Paper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "tissue paper",
      "facial tissue",
      "hand tissue",
      "paper towel"
    ],
    "aliases": [
      "used tissue"
    ],
    "icon": "🧻",
    "description": "Unused or dry paper towel/tissue.",
    "whyCategory": "Dry paper scrap.",
    "instructions": [
      "Dispose in Blue dry waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Bio-contaminated tissues belong in Hazardous/Sanitary waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "shredded-paper",
    "name": "Shredded Paper",
    "category": "Dry",
    "subcategory": "Paper",
    "keywords": [
      "shredded paper",
      "shredded document",
      "paper strips"
    ],
    "aliases": [
      "document shreds"
    ],
    "icon": "✂️",
    "description": "Shredded office document strips.",
    "whyCategory": "Fine paper strips.",
    "instructions": [
      "Bag in paper bag and place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not let loose strips scatter in wind."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "cardboard-box",
    "name": "Cardboard Box",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "cardboard box",
      "corrugated box",
      "carton",
      "shipping box"
    ],
    "aliases": [
      "delivery carton"
    ],
    "icon": "📦",
    "description": "Corrugated thick paperboard box.",
    "whyCategory": "Dry paperboard structure.",
    "instructions": [
      "Flatten box completely to save bin volume; place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave outdoors in rain."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "corrugated-cardboard",
    "name": "Corrugated Cardboard",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "corrugated cardboard",
      "fluted cardboard",
      "heavy cardboard sheet"
    ],
    "aliases": [
      "packing cardboard sheet"
    ],
    "icon": "📦",
    "description": "Fluted heavy protective cardboard sheet.",
    "whyCategory": "Dry paperboard.",
    "instructions": [
      "Fold or cut flat and deposit in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix oil-soaked cardboard with clean paper."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "cereal-box",
    "name": "Cereal Box",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "cereal box",
      "paper food box",
      "thin cardboard box"
    ],
    "aliases": [
      "cornflakes box"
    ],
    "icon": "🥣",
    "description": "Thin paperboard retail box used for dry foods.",
    "whyCategory": "Clean dry paperboard packaging.",
    "instructions": [
      "Remove inner plastic wax bag; flatten cardboard box into Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Inner plastic bag goes to dry plastic packaging."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "shoe-box",
    "name": "Shoe Box",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "shoe box",
      "footwear box",
      "cardboard shoe container"
    ],
    "aliases": [
      "footwear carton"
    ],
    "icon": "👟",
    "description": "Rigid paperboard footwear box.",
    "whyCategory": "Clean dry paperboard container.",
    "instructions": [
      "Flatten box and lid; place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave tissue silica gel packs loosely inside."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "packaging-cardboard",
    "name": "Packaging Cardboard",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "packaging cardboard",
      "appliance box",
      "electronics cardboard"
    ],
    "aliases": [
      "tv box packaging"
    ],
    "icon": "📦",
    "description": "Heavy paperboard box used for shipping appliances.",
    "whyCategory": "Clean cardboard.",
    "instructions": [
      "Flatten and bundle for dry recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove styrofoam inserts."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "delivery-box",
    "name": "Delivery Box",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "delivery box",
      "amazon box",
      "courier box",
      "e-commerce carton"
    ],
    "aliases": [
      "flipkart box"
    ],
    "icon": "📦",
    "description": "E-commerce shipping box.",
    "whyCategory": "Cardboard container.",
    "instructions": [
      "Remove plastic tape; flatten box into Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Plastic bubble wrap goes to dry plastic."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "carton",
    "name": "Carton",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "carton",
      "egg carton cardboard",
      "juice carton outer"
    ],
    "aliases": [
      "paperboard carton"
    ],
    "icon": "📦",
    "description": "Paperboard storage carton.",
    "whyCategory": "Dry paperboard container.",
    "instructions": [
      "Flatten carton and place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw liquids inside carton."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "pizza-box",
    "name": "Pizza Box",
    "category": "Dry",
    "subcategory": "Cardboard",
    "keywords": [
      "pizza box",
      "dominos box",
      "greasy pizza box"
    ],
    "aliases": [
      "grease cardboard box"
    ],
    "icon": "🍕",
    "description": "Paperboard pizza delivery container with food grease.",
    "whyCategory": "Oil-contaminated paperboard.",
    "instructions": [
      "If greasy, discard in Blue dry waste bin (cannot be recycled into high-grade paper).",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not put heavily greased cardboard in clean paper recycling."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-cotton-cloth",
    "name": "Old Cotton Cloth",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old cotton cloth",
      "cotton rag",
      "kapda",
      "suti kapda"
    ],
    "aliases": [
      "cotton dusting rag"
    ],
    "icon": "👕",
    "description": "Worn-out dry cotton rag or fabric scrap.",
    "whyCategory": "Dry textile waste.",
    "instructions": [
      "Ensure cloth is dry; place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw oil-soaked industrial rags in home dry bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-clothes",
    "name": "Old Clothes",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old clothes",
      "used clothing",
      "worn clothes",
      "purane kapde"
    ],
    "aliases": [
      "discarded garments"
    ],
    "icon": "👔",
    "description": "Unusable or torn household garments.",
    "whyCategory": "Dry textile matter (donate good wearable clothes first!).",
    "instructions": [
      "Donate wearable clothes; place non-reusable dry clothes into Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard wet damp clothes to prevent mold."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "fabric-scraps",
    "name": "Fabric Scraps",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "fabric scraps",
      "tailor waste",
      "cloth cutouts"
    ],
    "aliases": [
      "cutting kapda scrap"
    ],
    "icon": "🧵",
    "description": "Small cloth cuttings left over from tailoring.",
    "whyCategory": "Dry textile scrap.",
    "instructions": [
      "Bag dry fabric scraps and put in Blue dry waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw into wet food waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "torn-shirt",
    "name": "Torn Shirt",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "torn shirt",
      "damaged shirt",
      "old shirt"
    ],
    "aliases": [
      "phata shirt"
    ],
    "icon": "👔",
    "description": "Torn unwearable shirt.",
    "whyCategory": "Dry textile waste.",
    "instructions": [
      "Place dry shirt in Blue waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix wet food with textiles."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "torn-trousers",
    "name": "Torn Trousers",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "torn trousers",
      "damaged pants",
      "old jeans",
      "phata pants"
    ],
    "aliases": [
      "torn jeans"
    ],
    "icon": "👖",
    "description": "Torn or unwearable pants.",
    "whyCategory": "Dry heavy textile.",
    "instructions": [
      "Put dry pants into Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove metal belt buckles."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-bedsheet",
    "name": "Old Bedsheet",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old bedsheet",
      "chaddar",
      "bed cover waste"
    ],
    "aliases": [
      "purani chaddar"
    ],
    "icon": "🛏️",
    "description": "Worn-out household bedsheet.",
    "whyCategory": "Dry fabric textile.",
    "instructions": [
      "Cut into cleaning rags or place dry bedsheet in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw damp bedsheets in sealed dry bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-towel",
    "name": "Old Towel",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old towel",
      "tauloliya",
      "worn towel"
    ],
    "aliases": [
      "purana tauloliya"
    ],
    "icon": "🧴",
    "description": "Torn or frayed terrycloth bath towel.",
    "whyCategory": "Dry textile scrap.",
    "instructions": [
      "Ensure towel is dry; place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not place wet soggy towels in dry bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-curtain",
    "name": "Old Curtain",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old curtain",
      "drape waste",
      "parda"
    ],
    "aliases": [
      "purana parda"
    ],
    "icon": "🪟",
    "description": "Old window curtain fabric.",
    "whyCategory": "Dry textile material.",
    "instructions": [
      "Remove metal plastic curtain rings; place cloth curtain in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Metal/plastic rings go to metal/plastic scrap."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "textile-waste",
    "name": "Textile Waste",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "textile waste",
      "mixed fabric scrap",
      "cloth waste"
    ],
    "aliases": [
      "garment scrap"
    ],
    "icon": "🧵",
    "description": "Mixed discarded textile remnants.",
    "whyCategory": "Dry textile scrap.",
    "instructions": [
      "Deposit in Blue dry waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "worn-out-fabric",
    "name": "Worn-out Fabric",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "worn-out fabric",
      "frayed cloth",
      "old rag"
    ],
    "aliases": [
      "scrap fabric"
    ],
    "icon": "👕",
    "description": "Frayed non-reusable cloth.",
    "whyCategory": "Dry fabric.",
    "instructions": [
      "Put in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wet."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "old-sock",
    "name": "Old Sock",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "old sock",
      "torn sock",
      "moza"
    ],
    "aliases": [
      "single sock waste"
    ],
    "icon": "🧦",
    "description": "Single or torn old sock.",
    "whyCategory": "Dry textile item.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Ensure dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "pillow-cover",
    "name": "Pillow Cover",
    "category": "Dry",
    "subcategory": "Textile",
    "keywords": [
      "pillow cover",
      "takiya cover",
      "pillowcase scrap"
    ],
    "aliases": [
      "old pillowcase"
    ],
    "icon": "🛌",
    "description": "Worn-out cotton pillowcase.",
    "whyCategory": "Dry fabric textile.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "wooden-ice-cream-stick",
    "name": "Wooden Ice Cream Stick",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "wooden ice cream stick",
      "ice cream stick",
      "kulfi stick"
    ],
    "aliases": [
      "popsicle stick"
    ],
    "icon": "🍦",
    "description": "Small birchwood stick from popsicles.",
    "whyCategory": "Dry wood material.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw stick wrapped inside plastic packaging."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "small-wooden-waste",
    "name": "Small Wooden Waste",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "small wooden waste",
      "wood scrap",
      "wooden block"
    ],
    "aliases": [
      "small wood piece"
    ],
    "icon": "🪵",
    "description": "Small untreated clean wood scraps.",
    "whyCategory": "Dry natural wood.",
    "instructions": [
      "Place in Blue dry waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not include painted chemically treated wood in compost."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "pencil",
    "name": "Pencil",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "pencil",
      "wooden pencil",
      "lead pencil"
    ],
    "aliases": [
      "kachi pencil"
    ],
    "icon": "✏️",
    "description": "Wooden casing pencil with graphite core.",
    "whyCategory": "Dry wood and graphite waste.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw sharp pencil tips loosely into soft plastic bags."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "eraser",
    "name": "Eraser",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "eraser",
      "rubber eraser",
      "pencil eraser"
    ],
    "aliases": [
      "mitane wala rubber"
    ],
    "icon": "🧽",
    "description": "Synthetic rubber eraser block.",
    "whyCategory": "Non-recyclable synthetic dry rubber.",
    "instructions": [
      "Place in Blue dry waste container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn rubber erasers."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "rubber-item",
    "name": "Rubber Item",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "rubber item",
      "rubber scrap",
      "rubber tube"
    ],
    "aliases": [
      "dry rubber item"
    ],
    "icon": "🛞",
    "description": "Old dry synthetic or natural rubber product.",
    "whyCategory": "Dry non-recyclable rubber.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn rubber."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "cork",
    "name": "Cork",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "cork",
      "bottle cork",
      "wine cork"
    ],
    "aliases": [
      "wooden cork stopper"
    ],
    "icon": "🍾",
    "description": "Natural oak bark wine bottle stopper.",
    "whyCategory": "Dry organic wood material.",
    "instructions": [
      "Place in Blue dry bin or compost pit.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw synthetic plastic corks into compost."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "non-recyclable-packaging",
    "name": "Non-recyclable Packaging",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "non-recyclable packaging",
      "mixed plastic foil",
      "thermoform tray"
    ],
    "aliases": [
      "laminated film packaging"
    ],
    "icon": "📦",
    "description": "Multi-layer non-recyclable dry composite packaging.",
    "whyCategory": "Dry non-recyclable packaging waste.",
    "instructions": [
      "Deposit in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in organic wet waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "pencil-shavings",
    "name": "Pencil Shavings",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "pencil shavings",
      "pencil trash",
      "sharpened wood shavings"
    ],
    "aliases": [
      "pencil kachra"
    ],
    "icon": "✏️",
    "description": "Wood shavings and graphite dust from sharpening pencils.",
    "whyCategory": "Dry wood scrap.",
    "instructions": [
      "Place in Blue dry waste bin or compost pit.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not blow dust into air."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "wooden-chopstick",
    "name": "Wooden Chopstick",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "wooden chopstick",
      "bamboo chopstick",
      "disposable chopstick"
    ],
    "aliases": [
      "wooden eating stick"
    ],
    "icon": "🥢",
    "description": "Disposable bamboo or wooden eating sticks.",
    "whyCategory": "Dry wood material.",
    "instructions": [
      "Deposit in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw plastic wrapper into wet bin."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "coconut-shell",
    "name": "Coconut Shell",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "coconut shell",
      "nariyal khol",
      "hard coconut shell"
    ],
    "aliases": [
      "nariyal shell"
    ],
    "icon": "🥥",
    "description": "Hard outer wooden shell of coconut.",
    "whyCategory": "Dense woody organic waste.",
    "instructions": [
      "Place in Blue dry waste or break small for slow composting.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw unbroken hard shells into soft kitchen compost."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "bamboo-toothbrush",
    "name": "Bamboo Toothbrush",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "bamboo toothbrush",
      "eco toothbrush",
      "wooden toothbrush"
    ],
    "aliases": [
      "bamboo brush stem"
    ],
    "icon": "🪥",
    "description": "Bamboo handle toothbrush.",
    "whyCategory": "Dry bamboo wood handle.",
    "instructions": [
      "Remove nylon bristles with pliers (nylon goes to dry trash); place bamboo handle in Blue bin or compost.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not compost synthetic bristles."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "toothpick",
    "name": "Toothpick",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "toothpick",
      "wooden toothpick",
      "dant khodani"
    ],
    "aliases": [
      "toothpick stick"
    ],
    "icon": "🥢",
    "description": "Small wooden toothpick stick.",
    "whyCategory": "Dry wood scrap.",
    "instructions": [
      "Place in Blue dry waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not drop loose into soft plastic bags."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "broom-waste",
    "name": "Broom Waste",
    "category": "Dry",
    "subcategory": "Household Waste",
    "keywords": [
      "broom waste",
      "jhadu scrap",
      "broken broom"
    ],
    "aliases": [
      "coconut broom fiber"
    ],
    "icon": "🧹",
    "description": "Worn coconut fiber or plastic broom bristles.",
    "whyCategory": "Dry household scrap.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn synthetic broom plastic."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "mop-head",
    "name": "Mop Head",
    "category": "Dry",
    "subcategory": "Household Waste",
    "keywords": [
      "mop head",
      "pocha head",
      "cotton mop scrap"
    ],
    "aliases": [
      "old mop cloth"
    ],
    "icon": "🪠",
    "description": "Old worn cotton or synthetic floor mop head.",
    "whyCategory": "Dry household textile scrap.",
    "instructions": [
      "Ensure dry and place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not place wet dirty mops in dry bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "sponge",
    "name": "Sponge",
    "category": "Dry",
    "subcategory": "Household Waste",
    "keywords": [
      "sponge",
      "cleaning sponge",
      "dishwashing sponge"
    ],
    "aliases": [
      "scrub sponge"
    ],
    "icon": "🧽",
    "description": "Synthetic foam cleaning sponge.",
    "whyCategory": "Dry non-recyclable synthetic foam.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not attempt to recycle synthetic foam."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "rubber-band",
    "name": "Rubber Band",
    "category": "Dry",
    "subcategory": "Other Dry",
    "keywords": [
      "rubber band",
      "elastic band",
      "rubber string"
    ],
    "aliases": [
      "gardi rubber"
    ],
    "icon": "➰",
    "description": "Small elastic rubber bands.",
    "whyCategory": "Dry elastic rubber scrap.",
    "instructions": [
      "Deposit in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw into wet food bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "plastic-bottle",
    "name": "Plastic Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic bottle",
      "bottle",
      "water bottle",
      "pet bottle",
      "cold drink bottle"
    ],
    "aliases": [
      "mineral water bottle",
      "plastic water bottle"
    ],
    "icon": "🥤",
    "description": "Clear PET (#1) or HDPE (#2) plastic drink bottle.",
    "whyCategory": "Highly recyclable thermoplastic suitable for mechanical reprocessing.",
    "instructions": [
      "Empty all liquid contents and rinse briefly.",
      "Crush sideways to save container volume and screw cap back on.",
      "Place in Yellow (Recyclable) bin."
    ],
    "dont": [
      "Do not leave liquids inside before binning.",
      "Never burn plastic bottles."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "plastic-bottle",
      "glass-bottle",
      "shampoo-bottle"
    ]
  },
  {
    "id": "pet-bottle",
    "name": "PET Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "pet bottle",
      "polyethylene terephthalate bottle",
      "clear drink bottle"
    ],
    "aliases": [
      "pet beverage bottle"
    ],
    "icon": "🥤",
    "description": "Transparent rigid plastic bottle marked resin code #1.",
    "whyCategory": "Primary high-grade recyclable plastic.",
    "instructions": [
      "Rinse, crush flat, and place in Yellow recyclable bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw with wet food garbage."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "water-bottle",
    "name": "Water Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "water bottle",
      "bisleri bottle",
      "drinking water bottle"
    ],
    "aliases": [
      "packaged water bottle"
    ],
    "icon": "🥤",
    "description": "Packaged drinking water plastic bottle.",
    "whyCategory": "Recyclable PET bottle.",
    "instructions": [
      "Rinse, crush, and place in Yellow recycling bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave half filled."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "soft-drink-bottle",
    "name": "Soft Drink Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "soft drink bottle",
      "coke bottle",
      "soda bottle",
      "pepsi bottle"
    ],
    "aliases": [
      "aerated drink bottle"
    ],
    "icon": "🥤",
    "description": "Carbonated beverage plastic bottle.",
    "whyCategory": "Recyclable PET container.",
    "instructions": [
      "Empty soda liquid completely; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "juice-bottle",
    "name": "Juice Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "juice bottle",
      "plastic juice container",
      "real juice bottle"
    ],
    "aliases": [
      "fruity plastic bottle"
    ],
    "icon": "🥤",
    "description": "Rigid plastic juice bottle.",
    "whyCategory": "Recyclable plastic.",
    "instructions": [
      "Rinse sweet juice sticky residue; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave sweet juice residue inside."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "shampoo-bottle",
    "name": "Shampoo Bottle",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "shampoo bottle",
      "conditioner bottle",
      "hair wash container"
    ],
    "aliases": [
      "plastic shampoo bottle"
    ],
    "icon": "🧴",
    "description": "Rigid HDPE (#2) plastic hair care bottle.",
    "whyCategory": "Recyclable high-density polyethylene plastic.",
    "instructions": [
      "Rinse out soap residue inside.",
      "Replace cap and deposit in Yellow recyclable bin."
    ],
    "dont": [
      "Do not throw full of shampoo."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "conditioner-bottle",
    "name": "Conditioner Bottle",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "conditioner bottle",
      "hair conditioner container"
    ],
    "aliases": [
      "plastic conditioner bottle"
    ],
    "icon": "🧴",
    "description": "Opaque HDPE plastic conditioner bottle.",
    "whyCategory": "Recyclable rigid plastic.",
    "instructions": [
      "Rinse residue and place cap on; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with hazardous chemical solvent bottles."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "detergent-bottle",
    "name": "Detergent Bottle",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "detergent bottle",
      "liquid detergent container",
      "fabric conditioner bottle"
    ],
    "aliases": [
      "plastic detergent jug"
    ],
    "icon": "🧴",
    "description": "Heavy duty HDPE plastic cleaning detergent jug.",
    "whyCategory": "Recyclable rigid plastic container.",
    "instructions": [
      "Rinse out remaining liquid soapy residue.",
      "Place in Yellow recycling stream."
    ],
    "dont": [
      "Do not mix with hazardous chemical solvent bottles."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-container",
    "name": "Plastic Container",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic container",
      "food container",
      "tupperware",
      "takeout box"
    ],
    "aliases": [
      "plastic dabba box"
    ],
    "icon": "🍱",
    "description": "Rigid polypropylene (#5) or PET food box.",
    "whyCategory": "Clean rigid plastic containers are recyclable.",
    "instructions": [
      "Scrape and rinse food grease off thoroughly.",
      "Stack tub and lid in Yellow recyclable bin."
    ],
    "dont": [
      "Do not send greasy food-filled boxes to recyclers."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "plastic-food-container",
      "plastic-bottle",
      "plastic-jar"
    ]
  },
  {
    "id": "food-container",
    "name": "Food Container",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "food container",
      "takeaway plastic container",
      "delivery plastic box"
    ],
    "aliases": [
      "swiggy plastic box"
    ],
    "icon": "🍱",
    "description": "Plastic food takeaway container.",
    "whyCategory": "Recyclable rigid plastic when clean.",
    "instructions": [
      "Rinse oil and food scraps; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not send food-dirty containers."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-jar",
    "name": "Plastic Jar",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic jar",
      "peanut butter jar",
      "plastic dabba jar"
    ],
    "aliases": [
      "plastic kitchen jar"
    ],
    "icon": "🫙",
    "description": "Clear or opaque rigid plastic kitchen storage jar.",
    "whyCategory": "Recyclable plastic container.",
    "instructions": [
      "Wash out oil or food residue inside jar.",
      "Place jar in Yellow recyclable bin."
    ],
    "dont": [
      "Do not place dirty oil jars in dry paper streams."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-tub",
    "name": "Plastic Tub",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic tub",
      "ice cream tub",
      "butter tub"
    ],
    "aliases": [
      "plastic curd tub"
    ],
    "icon": "🍨",
    "description": "Polypropylene plastic tub with lid.",
    "whyCategory": "Recyclable plastic tub.",
    "instructions": [
      "Rinse dairy/ice cream residue; place tub and lid in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard unrinsed."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-bucket",
    "name": "Plastic Bucket",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic bucket",
      "balti",
      "old bucket",
      "broken bucket"
    ],
    "aliases": [
      "broken plastic balti"
    ],
    "icon": "🪣",
    "description": "Large polypropylene household plastic bucket.",
    "whyCategory": "High-density recyclable plastic scrap.",
    "instructions": [
      "Clean out dirt or soap scum.",
      "Hand over to plastic recyclers or place in Yellow bin."
    ],
    "dont": [
      "Do not burn broken buckets."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-mug",
    "name": "Plastic Mug",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic mug",
      "bathing mug",
      "plastic magga"
    ],
    "aliases": [
      "broken plastic mug"
    ],
    "icon": "🥛",
    "description": "Household plastic bathroom mug.",
    "whyCategory": "Recyclable rigid plastic.",
    "instructions": [
      "Clean dirt and place in Yellow recycling bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-lid",
    "name": "Plastic Lid",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic lid",
      "bottle cap",
      "plastic cap"
    ],
    "aliases": [
      "plastic dabba lid"
    ],
    "icon": "🧢",
    "description": "Plastic bottle caps and jar lids.",
    "whyCategory": "Recyclable small rigid plastic.",
    "instructions": [
      "Screw caps back onto empty bottles or place lids in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw caps loosely in nature."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-cap",
    "name": "Plastic Cap",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic cap",
      "water bottle cap",
      "soda cap"
    ],
    "aliases": [
      "plastic bottle cap"
    ],
    "icon": "🧢",
    "description": "Small plastic bottle cap.",
    "whyCategory": "Recyclable plastic cap.",
    "instructions": [
      "Attach to bottle before binning.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not litter caps."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-packaging",
    "name": "Plastic Packaging (Rigid)",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic packaging (rigid)",
      "rigid plastic clamshell",
      "berry container"
    ],
    "aliases": [
      "clear plastic packaging"
    ],
    "icon": "📦",
    "description": "Rigid thermoformed plastic clamshell packaging.",
    "whyCategory": "Recyclable rigid plastic.",
    "instructions": [
      "Rinse food crumbs; deposit in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Soft thin plastic wrappers belong in dry non-recyclable."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-tray",
    "name": "Plastic Tray",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic tray",
      "biscuit plastic tray",
      "fruit plastic tray"
    ],
    "aliases": [
      "plastic food tray"
    ],
    "icon": "📥",
    "description": "Rigid plastic inner packaging tray.",
    "whyCategory": "Recyclable plastic packaging.",
    "instructions": [
      "Rinse clean and place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw dirty oily trays."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-crate",
    "name": "Plastic Crate",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic crate",
      "milk crate",
      "fruit crate"
    ],
    "aliases": [
      "heavy plastic crate"
    ],
    "icon": "🧺",
    "description": "Heavy duty industrial plastic crate.",
    "whyCategory": "High-grade recyclable plastic.",
    "instructions": [
      "Hand over to scrap recyclers.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "plastic-household-container",
    "name": "Plastic Household Container",
    "category": "Recyclable",
    "subcategory": "Plastic",
    "keywords": [
      "plastic household container",
      "dustbin plastic",
      "plastic basket"
    ],
    "aliases": [
      "plastic laundry basket"
    ],
    "icon": "🧺",
    "description": "Rigid plastic household basket or container.",
    "whyCategory": "Recyclable rigid plastic.",
    "instructions": [
      "Clean out dirt and place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "aluminium-can",
    "name": "Aluminium Can",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "aluminium can",
      "soda can",
      "drink can",
      "beverage can",
      "coke can"
    ],
    "aliases": [
      "cold drink can"
    ],
    "icon": "🥫",
    "description": "Lightweight infinitely recyclable aluminum drink container.",
    "whyCategory": "Aluminium recycling saves 95% of energy compared to raw metal production.",
    "instructions": [
      "Rinse out leftover drink.",
      "Crush sideways to save space.",
      "Deposit in Yellow recyclable bin."
    ],
    "dont": [
      "Do not fill crushed can with dirt."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "soft-drink-can",
    "name": "Soft Drink Can",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "soft drink can",
      "coke can",
      "pepsi can",
      "sprite can"
    ],
    "aliases": [
      "carbonated drink can"
    ],
    "icon": "🥫",
    "description": "Aluminum soft drink can.",
    "whyCategory": "Recyclable metal container.",
    "instructions": [
      "Rinse liquid and crush; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave liquids inside."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "food-can",
    "name": "Food Can",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "food can",
      "canned fruit tin",
      "baked beans can"
    ],
    "aliases": [
      "canned food tin"
    ],
    "icon": "🥫",
    "description": "Steel canned food tin.",
    "whyCategory": "Recyclable steel metal.",
    "instructions": [
      "Rinse out food gravy; push lid inside; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave sharp edges exposed."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "tin-can",
    "name": "Tin Can",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "tin can",
      "milkmaid tin",
      "canned soup tin"
    ],
    "aliases": [
      "steel food tin"
    ],
    "icon": "🥫",
    "description": "Steel canned food container plated with tin.",
    "whyCategory": "Recyclable ferrous metal container.",
    "instructions": [
      "Rinse out food residue.",
      "Push sharp lid edges inside can for collection safety.",
      "Deposit in Yellow recycling bin."
    ],
    "dont": [
      "Do not leave sharp metal lids loose in plastic garbage bags."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "steel-can",
    "name": "Steel Can",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "steel can",
      "steel food can",
      "paint tin empty clean"
    ],
    "aliases": [
      "empty steel tin"
    ],
    "icon": "🥫",
    "description": "Steel container or tin.",
    "whyCategory": "Recyclable ferrous metal.",
    "instructions": [
      "Rinse clean and place in Yellow recycling bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw full paint cans in metal recycling."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "metal-container",
    "name": "Metal Container",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "metal container",
      "tin box",
      "metal sweet box"
    ],
    "aliases": [
      "ghee tin container"
    ],
    "icon": "🥫",
    "description": "Decorative or storage metal tin box.",
    "whyCategory": "Recyclable metal packaging.",
    "instructions": [
      "Clean grease or sugar; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw oily tins."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "aluminium-foil",
    "name": "Aluminium Foil",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "aluminium foil",
      "silver foil",
      "food foil wrapper"
    ],
    "aliases": [
      "silver paper foil"
    ],
    "icon": "🫓",
    "description": "Thin silver metal wrapping foil.",
    "whyCategory": "Recyclable metal (when clean and free of heavy grease).",
    "instructions": [
      "Wipe off food crumbs; roll clean foil into a tight metal ball (at least 2 inches wide).",
      "Place in Yellow bin."
    ],
    "dont": [
      "Do not throw heavily gravy-soaked foil into clean paper."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "clean-aluminium-tray",
    "name": "Clean Aluminium Tray",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "clean aluminium tray",
      "takeaway foil container",
      "baking foil tray"
    ],
    "aliases": [
      "foil parcel container"
    ],
    "icon": "📥",
    "description": "Rigid foil food takeaway container.",
    "whyCategory": "Recyclable aluminum metal.",
    "instructions": [
      "Rinse off food particles; fold flat into Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw heavily soiled food trays."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "metal-lid",
    "name": "Metal Lid",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "metal lid",
      "jar metal cap",
      "bottle crown cap"
    ],
    "aliases": [
      "metal jar lid"
    ],
    "icon": "🪙",
    "description": "Steel jar lids or aluminum crown bottle caps.",
    "whyCategory": "Recyclable metal cap.",
    "instructions": [
      "Collect inside empty tin can or place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not scatter small caps."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "metal-bottle",
    "name": "Metal Bottle",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "metal bottle",
      "steel water bottle",
      "copper bottle"
    ],
    "aliases": [
      "aluminium water bottle"
    ],
    "icon": "🍾",
    "description": "Damaged stainless steel or copper drinking bottle.",
    "whyCategory": "Recyclable metal bottle.",
    "instructions": [
      "Place in Yellow bin or give to kabadiwala.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in organic bin."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "steel-utensil",
    "name": "Steel Utensil",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "steel utensil",
      "old steel plate",
      "broken steel vessel",
      "bartan"
    ],
    "aliases": [
      "purana steel bartan"
    ],
    "icon": "🍽️",
    "description": "Old or damaged stainless steel kitchen dish or pot.",
    "whyCategory": "High-value recyclable stainless steel metal.",
    "instructions": [
      "Clean off grease.",
      "Hand over to scrap metal dealers (kabadiwala) or deposit in metal recycling."
    ],
    "dont": [
      "Do not mix metal utensils in organic wet bins."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "scrap-metal",
    "name": "Scrap Metal",
    "category": "Recyclable",
    "subcategory": "Metal",
    "keywords": [
      "scrap metal",
      "iron wire",
      "metal piece",
      "broken hinge"
    ],
    "aliases": [
      "scrap iron"
    ],
    "icon": "⚙️",
    "description": "Miscellaneous small clean metal scrap pieces.",
    "whyCategory": "Recyclable metal scrap.",
    "instructions": [
      "Bundle safely and place in metal recycling or give to scrap dealer.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Wrap sharp metal pieces."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "glass-bottle",
    "name": "Glass Bottle",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "glass bottle",
      "glass container",
      "wine bottle",
      "sauce bottle"
    ],
    "aliases": [
      "kanch botal"
    ],
    "icon": "🍾",
    "description": "Container glass beverage bottle.",
    "whyCategory": "Infinitely recyclable container glass.",
    "instructions": [
      "Rinse liquid residues.",
      "Separate plastic/metal caps.",
      "Place carefully in Yellow bin without breaking."
    ],
    "dont": [
      "Do not throw broken glass loosely in plastic bags.",
      "Do not mix Pyrex cookware with container glass."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "glass-bottle",
      "plastic-bottle",
      "glass-jar"
    ]
  },
  {
    "id": "glass-jar",
    "name": "Glass Jar",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "glass jar",
      "jam jar",
      "pickle jar",
      "mason jar"
    ],
    "aliases": [
      "kanch ka jar"
    ],
    "icon": "🫙",
    "description": "Food preservation jar made of clear container glass.",
    "whyCategory": "Recyclable container glass.",
    "instructions": [
      "Rinse out oil or sweet syrup inside.",
      "Separate metal lid into metal recycling.",
      "Deposit glass jar in Yellow bin."
    ],
    "dont": [
      "Do not leave sticky jam residue in dry paper stacks."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "food-jar",
    "name": "Food Jar",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "food jar",
      "sauce glass jar",
      "mayonnaise glass jar"
    ],
    "aliases": [
      "kanch food jar"
    ],
    "icon": "🫙",
    "description": "Glass jar used for food packaging.",
    "whyCategory": "Recyclable container glass.",
    "instructions": [
      "Rinse clean and place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove metal cap."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "beverage-bottle",
    "name": "Beverage Bottle",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "beverage bottle",
      "beer bottle",
      "soda glass bottle"
    ],
    "aliases": [
      "kanch drink bottle"
    ],
    "icon": "🍾",
    "description": "Glass bottle for carbonated drinks or juice.",
    "whyCategory": "Recyclable container glass.",
    "instructions": [
      "Rinse and place carefully in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not break."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "glass-container",
    "name": "Glass Container",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "glass container",
      "clear glass dish",
      "glass storage jar"
    ],
    "aliases": [
      "kanch container"
    ],
    "icon": "🫙",
    "description": "Clear glass food container.",
    "whyCategory": "Recyclable glass.",
    "instructions": [
      "Rinse clean and deposit in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix broken window glass with container glass."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "clear-glass-container",
    "name": "Clear Glass Container",
    "category": "Recyclable",
    "subcategory": "Glass",
    "keywords": [
      "clear glass container",
      "flint glass bottle",
      "transparent glass jar"
    ],
    "aliases": [
      "clear kanch bottle"
    ],
    "icon": "🍾",
    "description": "Transparent uncolored container glass.",
    "whyCategory": "High-value clear container glass.",
    "instructions": [
      "Rinse and place in Yellow recycling stream.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not shatter."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "mobile-phone",
    "name": "Mobile Phone",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "mobile phone",
      "smartphone",
      "phone",
      "cellphone",
      "android",
      "iphone"
    ],
    "aliases": [
      "cell phone",
      "smart phone"
    ],
    "icon": "📱",
    "description": "Handheld smartphone or feature phone.",
    "whyCategory": "Contains circuit boards, precious heavy metals, and lithium batteries requiring specialized e-waste processing.",
    "instructions": [
      "Perform factory data reset to wipe personal information.",
      "Remove SIM card and external SD card.",
      "Drop off at an authorized E-Waste collection kiosk."
    ],
    "dont": [
      "Never throw mobile phones into regular household garbage.",
      "Do not puncture lithium phone batteries."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "smartphone",
    "name": "Smartphone",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "smartphone",
      "android phone",
      "iphone device",
      "touchscreen phone"
    ],
    "aliases": [
      "smart phone device"
    ],
    "icon": "📱",
    "description": "Modern touchscreen smartphone.",
    "whyCategory": "Electronic device containing lithium battery and microchips.",
    "instructions": [
      "Factory reset data.",
      "Deliver to authorized e-waste collection point."
    ],
    "dont": [
      "Do not dispose in regular trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "tablet",
    "name": "Tablet",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "tablet",
      "ipad",
      "android tablet",
      "tab"
    ],
    "aliases": [
      "apple ipad"
    ],
    "icon": "📱",
    "description": "Flat touch-screen tablet computer.",
    "whyCategory": "Electronic gadget with rechargeable lithium battery.",
    "instructions": [
      "Reset settings to wipe data.",
      "Take to authorized e-waste collector."
    ],
    "dont": [
      "Do not throw in general trash bins."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "laptop",
    "name": "Laptop",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "laptop",
      "notebook computer",
      "macbook",
      "old laptop"
    ],
    "aliases": [
      "laptop computer"
    ],
    "icon": "💻",
    "description": "Portable laptop computer containing lithium battery and motherboards.",
    "whyCategory": "E-waste item containing toxic circuit metals and lithium power packs.",
    "instructions": [
      "Back up files and format hard drive.",
      "Separate power cord.",
      "Deliver to certified e-waste recycling collection centers."
    ],
    "dont": [
      "Never disassemble battery cell packs yourself."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "desktop-computer",
    "name": "Desktop Computer",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "desktop computer",
      "pc tower",
      "cpu cabinet",
      "desktop pc"
    ],
    "aliases": [
      "personal computer tower"
    ],
    "icon": "🖥️",
    "description": "Desktop CPU cabinet tower and internal hardware.",
    "whyCategory": "Heavy e-waste containing circuit boards and power supplies.",
    "instructions": [
      "Schedule specialized doorstep e-waste pickup.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dump in roadside waste containers."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "monitor",
    "name": "Monitor",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "monitor",
      "computer screen",
      "lcd monitor",
      "led monitor"
    ],
    "aliases": [
      "pc monitor"
    ],
    "icon": "🖥️",
    "description": "Desktop display screen monitor.",
    "whyCategory": "Electronic display component.",
    "instructions": [
      "Keep glass screen intact without cracking.",
      "Deliver to e-waste recycling depot."
    ],
    "dont": [
      "Do not smash glass display panels."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "computer",
    "name": "Computer",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "computer",
      "desktop pc",
      "personal computer",
      "computer system"
    ],
    "aliases": [
      "pc unit"
    ],
    "icon": "🖥️",
    "description": "Personal computer tower or system.",
    "whyCategory": "E-waste system.",
    "instructions": [
      "Wipe hard drive data; take to authorized e-waste collector.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dumpster."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "calculator",
    "name": "Calculator",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "calculator",
      "pocket calculator",
      "scientific calculator"
    ],
    "aliases": [
      "electronic calculator"
    ],
    "icon": "🔢",
    "description": "Electronic desk or scientific calculator.",
    "whyCategory": "Small electronic device.",
    "instructions": [
      "Remove button batteries if accessible; deposit calculator in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw batteries in normal trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "digital-camera",
    "name": "Digital Camera",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "digital camera",
      "camera",
      "dslr camera",
      "point and shoot camera"
    ],
    "aliases": [
      "digital dslr"
    ],
    "icon": "📷",
    "description": "Electronic digital photography camera.",
    "whyCategory": "Electronic optical device.",
    "instructions": [
      "Remove lithium camera battery and SD card.",
      "Take camera to e-waste recycling kiosk."
    ],
    "dont": [
      "Do not throw camera batteries in wet bin."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "video-camera",
    "name": "Video Camera",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "video camera",
      "handycam",
      "camcorder"
    ],
    "aliases": [
      "digital camcorder"
    ],
    "icon": "📹",
    "description": "Video recording camcorder.",
    "whyCategory": "Electronic video hardware.",
    "instructions": [
      "Remove battery; place in e-waste drop box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not crush electronics."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "mp3-player",
    "name": "MP3 Player",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "mp3 player",
      "ipod",
      "music player"
    ],
    "aliases": [
      "audio mp3 player"
    ],
    "icon": "📻",
    "description": "Portable digital audio music player.",
    "whyCategory": "Small electronic device with rechargeable cell.",
    "instructions": [
      "Deposit in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "gaming-controller",
    "name": "Gaming Controller",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "gaming controller",
      "gamepad",
      "joystick",
      "ps4 controller",
      "xbox controller"
    ],
    "aliases": [
      "console gamepad"
    ],
    "icon": "🎮",
    "description": "Video game console handheld controller.",
    "whyCategory": "Electronic peripheral.",
    "instructions": [
      "Remove AA batteries if wireless; take controller to e-waste recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic recycling."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "game-console",
    "name": "Game Console",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "game console",
      "playstation",
      "xbox",
      "nintendo switch"
    ],
    "aliases": [
      "gaming console unit"
    ],
    "icon": "🎮",
    "description": "Video gaming home console unit.",
    "whyCategory": "Complex electronic hardware.",
    "instructions": [
      "Factory reset console data; deliver to e-waste recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in household trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "smartwatch",
    "name": "Smartwatch",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "smartwatch",
      "fitness band",
      "apple watch",
      "galaxy watch"
    ],
    "aliases": [
      "smart watch band"
    ],
    "icon": "⌚",
    "description": "Wearable electronic smartwatch or fitness tracker.",
    "whyCategory": "Micro-electronic device with lithium pouch cell.",
    "instructions": [
      "Unpair phone data; place in e-waste drop box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not puncture tiny lithium watch battery."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "electronic-reader",
    "name": "Electronic Reader",
    "category": "E-Waste",
    "subcategory": "Personal Electronics",
    "keywords": [
      "electronic reader",
      "kindle",
      "e-reader",
      "e-book reader"
    ],
    "aliases": [
      "amazon kindle"
    ],
    "icon": "📖",
    "description": "E-ink display digital reader.",
    "whyCategory": "Electronic reading tablet.",
    "instructions": [
      "Wipe personal account; deposit in e-waste drop point.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in paper recycling."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "keyboard",
    "name": "Keyboard",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "keyboard",
      "computer keyboard",
      "usb keyboard",
      "wireless keyboard"
    ],
    "aliases": [
      "pc keyboard"
    ],
    "icon": "⌨️",
    "description": "Computer typing input keyboard.",
    "whyCategory": "Electronic peripheral with circuit board assembly.",
    "instructions": [
      "Remove AA/AAA batteries if wireless.",
      "Deposit keyboard in e-waste bin."
    ],
    "dont": [
      "Do not throw into household plastic waste."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "mouse",
    "name": "Mouse",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "mouse",
      "computer mouse",
      "wireless mouse",
      "optical mouse"
    ],
    "aliases": [
      "pc mouse"
    ],
    "icon": "🖱️",
    "description": "Computer optical mouse pointing device.",
    "whyCategory": "Electronic gadget peripheral.",
    "instructions": [
      "Remove removable battery if wireless.",
      "Hand mouse over to e-waste recycler."
    ],
    "dont": [
      "Do not mix with dry plastic packaging."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "webcam",
    "name": "Webcam",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "webcam",
      "computer camera",
      "usb webcam"
    ],
    "aliases": [
      "pc webcam"
    ],
    "icon": "📷",
    "description": "USB computer video camera.",
    "whyCategory": "Electronic peripheral.",
    "instructions": [
      "Deposit in e-waste recycling box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "usb-drive",
    "name": "USB Drive",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "usb drive",
      "pen drive",
      "flash drive",
      "thumb drive"
    ],
    "aliases": [
      "pendrive"
    ],
    "icon": "💾",
    "description": "Portable flash memory storage drive.",
    "whyCategory": "Micro-electronic storage device.",
    "instructions": [
      "Wipe digital contents if working.",
      "Deposit small flash drive in e-waste drop box."
    ],
    "dont": [
      "Do not burn electronics."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "external-hard-drive",
    "name": "External Hard Drive",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "external hard drive",
      "portable hdd",
      "external ssd"
    ],
    "aliases": [
      "external drive"
    ],
    "icon": "💾",
    "description": "External magnetic or solid-state computer drive.",
    "whyCategory": "Electronic storage device.",
    "instructions": [
      "Format drive data; deliver to e-waste recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in normal trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "memory-card",
    "name": "Memory Card",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "memory card",
      "sd card",
      "micro sd card"
    ],
    "aliases": [
      "camera memory card"
    ],
    "icon": "🎴",
    "description": "Compact flash memory storage card.",
    "whyCategory": "Micro-electronic storage component.",
    "instructions": [
      "Place in small e-waste collection bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn microchips."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "computer-speaker",
    "name": "Computer Speaker",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "computer speaker",
      "pc speakers",
      "desktop speaker"
    ],
    "aliases": [
      "audio pc speaker"
    ],
    "icon": "🔊",
    "description": "Desktop computer audio speaker unit.",
    "whyCategory": "Audio electronic peripheral.",
    "instructions": [
      "Coil audio cables; place in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with plastic recycling."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "printer",
    "name": "Printer",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "printer",
      "inkjet printer",
      "laser printer"
    ],
    "aliases": [
      "desktop printer"
    ],
    "icon": "🖨️",
    "description": "Document printing office machine.",
    "whyCategory": "Complex electro-mechanical equipment.",
    "instructions": [
      "Remove ink/toner cartridges (recycle separately); schedule e-waste pickup for printer.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw ink cartridges in wet garbage."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "scanner",
    "name": "Scanner",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "scanner",
      "document scanner",
      "flatbed scanner"
    ],
    "aliases": [
      "office scanner"
    ],
    "icon": "🖨️",
    "description": "Document glass scanner unit.",
    "whyCategory": "Electronic imaging hardware.",
    "instructions": [
      "Keep scanner glass unbroken; deliver to e-waste recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not shatter glass."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "router",
    "name": "Router",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "router",
      "wi-fi router",
      "internet router",
      "modem router"
    ],
    "aliases": [
      "broadband router"
    ],
    "icon": "📶",
    "description": "Networking Wi-Fi router box.",
    "whyCategory": "Networking electronic hardware.",
    "instructions": [
      "Unplug power adapter; deposit router in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard in household trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "modem",
    "name": "Modem",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "modem",
      "broadband modem",
      "cable modem"
    ],
    "aliases": [
      "internet modem"
    ],
    "icon": "📶",
    "description": "Internet connection signal modem.",
    "whyCategory": "Networking electronic equipment.",
    "instructions": [
      "Place in e-waste recycling box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic bin."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "wi-fi-device",
    "name": "Wi-Fi Device",
    "category": "E-Waste",
    "subcategory": "Computer Accessories",
    "keywords": [
      "wi-fi device",
      "dongle",
      "jiofi",
      "usb wi-fi dongle"
    ],
    "aliases": [
      "portable wifi dongle"
    ],
    "icon": "📶",
    "description": "Portable cellular Wi-Fi hotspot dongle.",
    "whyCategory": "Small networking gadget.",
    "instructions": [
      "Remove battery if removable; place in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "usb-cable",
    "name": "USB Cable",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "usb cable",
      "charging cable",
      "data cable",
      "type c cable"
    ],
    "aliases": [
      "phone data cord"
    ],
    "icon": "🧵",
    "description": "Copper wire charging or data transmission cord.",
    "whyCategory": "Electrical wiring component.",
    "instructions": [
      "Bundle wire and deposit in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic wire insulation outdoors."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "hdmi-cable",
    "name": "HDMI Cable",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "hdmi cable",
      "tv hdmi cord",
      "display cable"
    ],
    "aliases": [
      "hdmi wire"
    ],
    "icon": "🔌",
    "description": "High-definition video transmission cable.",
    "whyCategory": "Electrical wiring assembly.",
    "instructions": [
      "Coil wire and place in e-waste recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn wire."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "ethernet-cable",
    "name": "Ethernet Cable",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "ethernet cable",
      "lan cable",
      "network wire",
      "rj45 cable"
    ],
    "aliases": [
      "internet lan cable"
    ],
    "icon": "🔌",
    "description": "Network internet LAN cable.",
    "whyCategory": "Electrical network wiring.",
    "instructions": [
      "Coil wire into e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic outer sheath."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "charging-cable",
    "name": "Charging Cable",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "charging cable",
      "phone charging cord",
      "type c wire"
    ],
    "aliases": [
      "lightning charging cable"
    ],
    "icon": "🔌",
    "description": "Device charging wire.",
    "whyCategory": "Electrical cord.",
    "instructions": [
      "Deposit in e-waste drop box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not cut wires into trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "phone-charger",
    "name": "Phone Charger",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "phone charger",
      "mobile charger",
      "charging adapter"
    ],
    "aliases": [
      "phone charging block"
    ],
    "icon": "🔌",
    "description": "Wall transformer charger block for phones.",
    "whyCategory": "Electronic power adapter.",
    "instructions": [
      "Coil wire; drop block in e-waste collection bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in general trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "laptop-charger",
    "name": "Laptop Charger",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "laptop charger",
      "laptop power brick",
      "macbook charger"
    ],
    "aliases": [
      "laptop adapter brick"
    ],
    "icon": "🔌",
    "description": "Power transformer block for laptop computers.",
    "whyCategory": "Heavy electronic power supply block.",
    "instructions": [
      "Bundle cord and take block to e-waste recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not cut copper wires."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "power-adapter",
    "name": "Power Adapter",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "power adapter",
      "wall adapter",
      "dc power adapter"
    ],
    "aliases": [
      "plug adapter block"
    ],
    "icon": "🔌",
    "description": "Electronic wall power transformer adapter.",
    "whyCategory": "Power supply component.",
    "instructions": [
      "Deposit in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in plastic recycling."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "earphones",
    "name": "Earphones",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "earphones",
      "headphones",
      "airpods",
      "earbuds"
    ],
    "aliases": [
      "bluetooth earbuds"
    ],
    "icon": "🎧",
    "description": "Wired audio earphones or wireless earbud pods.",
    "whyCategory": "Electronic audio device containing micro-batteries.",
    "instructions": [
      "Deposit inside e-waste drop box at tech store.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw wireless earbuds in general garbage."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "headphones",
    "name": "Headphones",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "headphones",
      "over ear headphones",
      "headset"
    ],
    "aliases": [
      "gaming headphones"
    ],
    "icon": "🎧",
    "description": "Over-ear audio headphones or headset.",
    "whyCategory": "Audio electronic device.",
    "instructions": [
      "Place in e-waste recycling container.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not break plastics."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "bluetooth-speaker",
    "name": "Bluetooth Speaker",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "bluetooth speaker",
      "portable speaker",
      "wireless speaker"
    ],
    "aliases": [
      "jbl speaker"
    ],
    "icon": "🔊",
    "description": "Wireless audio speaker with rechargeable battery.",
    "whyCategory": "Electronic audio hardware with lithium cell.",
    "instructions": [
      "Deposit in e-waste collection box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not puncture internal battery."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "power-bank",
    "name": "Power Bank",
    "category": "E-Waste",
    "subcategory": "Cables & Accessories",
    "keywords": [
      "power bank",
      "portable charger",
      "battery bank"
    ],
    "aliases": [
      "portable power bank"
    ],
    "icon": "🔋",
    "description": "Portable lithium-ion battery pack for charging devices.",
    "whyCategory": "High-capacity lithium battery electronic pack.",
    "instructions": [
      "Cover USB ports with tape.",
      "Deliver directly to certified e-waste drop points."
    ],
    "dont": [
      "Never expose to high heat or crush power banks."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "remote-control",
    "name": "Remote Control",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "remote control",
      "tv remote",
      "ac remote"
    ],
    "aliases": [
      "setup box remote"
    ],
    "icon": "🎛️",
    "description": "Infrared TV or appliance remote control unit.",
    "whyCategory": "Electronic control unit.",
    "instructions": [
      "Always remove pencil batteries (AA/AAA) before disposal (batteries go to Hazardous waste; remote goes to E-Waste).",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not leave leaking batteries inside."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "electronic-toy",
    "name": "Electronic Toy",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "electronic toy",
      "remote control car",
      "battery toy"
    ],
    "aliases": [
      "electronic kids toy"
    ],
    "icon": "🧸",
    "description": "Battery-operated or wired electronic children toy.",
    "whyCategory": "Electronic toy peripheral.",
    "instructions": [
      "Remove all batteries before disposal.",
      "Place electronic toy in e-waste bin."
    ],
    "dont": [
      "Do not throw batteries into dry plastic bin."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "digital-clock",
    "name": "Digital Clock",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "digital clock",
      "alarm clock",
      "led desk clock"
    ],
    "aliases": [
      "electronic clock"
    ],
    "icon": "⏰",
    "description": "Electronic LED or LCD desk clock.",
    "whyCategory": "Electronic timekeeping device.",
    "instructions": [
      "Remove backup battery cell; deposit clock in e-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw battery in trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "electric-toothbrush",
    "name": "Electric Toothbrush",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "electric toothbrush",
      "rechargeable toothbrush",
      "power toothbrush"
    ],
    "aliases": [
      "electric dental brush"
    ],
    "icon": "🪥",
    "description": "Motorized dental toothbrush handle.",
    "whyCategory": "Personal electronic appliance with rechargeable cell.",
    "instructions": [
      "Separate removable brush head (brush head goes to dry waste); handle goes to e-waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not puncture handle battery."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "trimmer",
    "name": "Trimmer",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "trimmer",
      "hair trimmer",
      "beard trimmer",
      "clipper"
    ],
    "aliases": [
      "electric beard trimmer"
    ],
    "icon": "✂️",
    "description": "Rechargeable electric beard or hair trimmer.",
    "whyCategory": "Personal electronic grooming appliance.",
    "instructions": [
      "Clean hair off blades.",
      "Deliver trimmer handle to e-waste collector."
    ],
    "dont": [
      "Do not throw in household garbage."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "hair-dryer",
    "name": "Hair Dryer",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "hair dryer",
      "blow dryer",
      "hair styling dryer"
    ],
    "aliases": [
      "electric hair dryer"
    ],
    "icon": "💨",
    "description": "Electric heating blow dryer appliance.",
    "whyCategory": "Small electrical appliance.",
    "instructions": [
      "Coil power cord; deposit in e-waste recycling bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not cut cord."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "small-fan",
    "name": "Small Fan",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "small fan",
      "usb fan",
      "desk fan",
      "table fan"
    ],
    "aliases": [
      "portable electric fan"
    ],
    "icon": "🌬️",
    "description": "Small electric table or USB powered fan.",
    "whyCategory": "Small electrical appliance.",
    "instructions": [
      "Place in e-waste collection bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dump in regular trash."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "electronic-thermometer",
    "name": "Electronic Thermometer",
    "category": "E-Waste",
    "subcategory": "Small Electronics",
    "keywords": [
      "electronic thermometer",
      "digital thermometer",
      "fever thermometer"
    ],
    "aliases": [
      "medical digital thermometer"
    ],
    "icon": "🌡️",
    "description": "Digital electronic fever measuring device.",
    "whyCategory": "Small medical electronic device.",
    "instructions": [
      "Remove button cell battery; place digital body in e-waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Button cell goes to Hazardous waste."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "television",
    "name": "Television",
    "category": "E-Waste",
    "subcategory": "Large Electronics",
    "keywords": [
      "television",
      "tv",
      "led tv",
      "smart tv",
      "crt tv"
    ],
    "aliases": [
      "television set"
    ],
    "icon": "📺",
    "description": "Home television screen display unit.",
    "whyCategory": "Large electronic home appliance.",
    "instructions": [
      "Schedule specialized doorstep e-waste collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not break screen glass glass panels."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "refrigerator",
    "name": "Refrigerator",
    "category": "E-Waste",
    "subcategory": "Large Electronics",
    "keywords": [
      "refrigerator",
      "fridge",
      "freezer"
    ],
    "aliases": [
      "home fridge"
    ],
    "icon": "🧊",
    "description": "Home cooling refrigerator appliance.",
    "whyCategory": "Large cooling home appliance containing compressor and refrigerant circuits.",
    "instructions": [
      "Schedule professional municipal e-waste appliance pickup.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not puncture cooling coils."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "washing-machine",
    "name": "Washing Machine",
    "category": "E-Waste",
    "subcategory": "Large Electronics",
    "keywords": [
      "washing machine",
      "washer",
      "laundry machine"
    ],
    "aliases": [
      "clothes washer"
    ],
    "icon": "🧺",
    "description": "Home clothes washing machine.",
    "whyCategory": "Large electro-mechanical appliance.",
    "instructions": [
      "Arrange doorstep e-waste collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not abandon on public streets."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "microwave-oven",
    "name": "Microwave Oven",
    "category": "E-Waste",
    "subcategory": "Large Electronics",
    "keywords": [
      "microwave oven",
      "microwave",
      "oven"
    ],
    "aliases": [
      "kitchen microwave"
    ],
    "icon": "♨️",
    "description": "Kitchen microwave heating oven.",
    "whyCategory": "High-voltage electronic kitchen appliance.",
    "instructions": [
      "Schedule e-waste collection depot pickup.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not disassemble high-voltage capacitor transformer."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "air-conditioner",
    "name": "Air Conditioner",
    "category": "E-Waste",
    "subcategory": "Large Electronics",
    "keywords": [
      "air conditioner",
      "ac unit",
      "split ac",
      "window ac"
    ],
    "aliases": [
      "cooling ac",
      "ac",
      "aircon"
    ],
    "icon": "❄️",
    "description": "Home air conditioning unit.",
    "whyCategory": "Large HVAC cooling appliance.",
    "instructions": [
      "Have licensed HVAC technicians recover refrigerant before e-waste recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never vent refrigerant gas into air."
    ],
    "binColor": "Orange Bin",
    "badgeBg": "bg-amber-50",
    "badgeText": "text-amber-800"
  },
  {
    "id": "battery",
    "name": "Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "battery",
      "cell",
      "aa battery",
      "aaa battery",
      "dry cell"
    ],
    "aliases": [
      "alkaline battery"
    ],
    "icon": "🔋",
    "description": "Household alkaline or heavy-duty dry cell battery.",
    "whyCategory": "Contains corrosive chemicals and toxic heavy metals (zinc, manganese, nickel) that leach into soil if landfilled.",
    "instructions": [
      "Store in a dry container away from metal objects.",
      "Drop off at designated battery recycling bins or hazardous waste drives."
    ],
    "dont": [
      "Never burn batteries in open fires or trash heaps.",
      "Do not throw leaking batteries into paper recycling."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "battery",
      "aa-battery",
      "laptop-battery"
    ]
  },
  {
    "id": "aa-battery",
    "name": "AA Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "aa battery",
      "double a battery",
      "pencil battery cell"
    ],
    "aliases": [
      "aa cell"
    ],
    "icon": "🔋",
    "description": "Standard cylindrical AA battery cell.",
    "whyCategory": "Hazardous chemical power cell.",
    "instructions": [
      "Tape electrical terminals.",
      "Deposit in Red Hazardous bin or battery recycler."
    ],
    "dont": [
      "Never throw in normal trash."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "aaa-battery",
    "name": "AAA Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "aaa battery",
      "triple a battery",
      "thin pencil cell"
    ],
    "aliases": [
      "aaa cell"
    ],
    "icon": "🔋",
    "description": "Small cylindrical AAA battery cell.",
    "whyCategory": "Hazardous battery waste.",
    "instructions": [
      "Store dry and bring to hazardous waste battery collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in household garbage."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "button-battery",
    "name": "Button Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "button battery",
      "coin cell",
      "watch battery",
      "cr2032"
    ],
    "aliases": [
      "coin battery"
    ],
    "icon": "🪙",
    "description": "Flat disc button cell battery used in watches and remotes.",
    "whyCategory": "Contains concentrated lithium, silver, or mercury compounds.",
    "instructions": [
      "Wrap in tape to prevent accidental short-circuiting.",
      "Hand over to battery recycling center."
    ],
    "dont": [
      "Keep away from young children (choking and chemical burn hazard)."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "coin-cell",
    "name": "Coin Cell",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "coin cell",
      "cr2025",
      "lithium coin cell"
    ],
    "aliases": [
      "watch coin battery"
    ],
    "icon": "🪙",
    "description": "Lithium disc coin battery.",
    "whyCategory": "Hazardous lithium cell.",
    "instructions": [
      "Tape terminals; place in Red Hazardous bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not swallow."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "rechargeable-battery",
    "name": "Rechargeable Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "rechargeable battery",
      "nimh battery",
      "rechargeable aa"
    ],
    "aliases": [
      "rechargeable cell"
    ],
    "icon": "🔋",
    "description": "Rechargeable NiMH or Li-ion cell.",
    "whyCategory": "Hazardous heavy metal battery.",
    "instructions": [
      "Deliver to battery drop box.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not incinerate."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "lithium-ion-battery",
    "name": "Lithium-ion Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "lithium-ion battery",
      "li ion battery",
      "lithium cell"
    ],
    "aliases": [
      "liion battery pack"
    ],
    "icon": "🔋",
    "description": "High-energy density lithium battery.",
    "whyCategory": "Hazardous reactive lithium waste.",
    "instructions": [
      "Tape terminals firmly.",
      "Take to certified battery recycling facility."
    ],
    "dont": [
      "Never crush, puncture, or heat lithium batteries."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "laptop-battery",
    "name": "Laptop Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "laptop battery",
      "lithium ion battery pack",
      "rechargeable laptop cell"
    ],
    "aliases": [
      "notebook battery"
    ],
    "icon": "🔋",
    "description": "Multi-cell rechargeable lithium battery pack.",
    "whyCategory": "High-energy lithium hazardous battery component.",
    "instructions": [
      "Tape metal terminals with electrical tape.",
      "Deliver to certified hazardous electronic recycler."
    ],
    "dont": [
      "Do not puncture or force open battery casing."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "mobile-phone-battery",
    "name": "Mobile Phone Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "mobile phone battery",
      "phone battery",
      "lithium phone cell"
    ],
    "aliases": [
      "smartphone battery"
    ],
    "icon": "🔋",
    "description": "Flat smartphone lithium pouch battery.",
    "whyCategory": "Hazardous lithium pouch cell.",
    "instructions": [
      "Place in hazardous e-waste battery collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never puncture swollen batteries."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "car-battery",
    "name": "Car Battery",
    "category": "Hazardous",
    "subcategory": "Batteries",
    "keywords": [
      "car battery",
      "lead acid battery",
      "auto battery",
      "inverter battery"
    ],
    "aliases": [
      "vehicle battery"
    ],
    "icon": "🚗",
    "description": "Heavy lead-acid automobile battery.",
    "whyCategory": "Contains toxic lead plates and corrosive sulfuric acid.",
    "instructions": [
      "Hand over directly to auto battery dealer or certified lead recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never tilt battery or spill sulfuric acid."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "paint",
    "name": "Paint",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "paint",
      "liquid paint",
      "wall paint",
      "oil paint"
    ],
    "aliases": [
      "paint bucket"
    ],
    "icon": "🎨",
    "description": "Liquid oil-based or acrylic paint.",
    "whyCategory": "Contains toxic chemical solvents and volatile organic compounds.",
    "instructions": [
      "Allow liquid paint to dry completely using sand/sawdust; seal container and mark Hazardous.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pour liquid paint down domestic drains."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "paint-container",
    "name": "Paint Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "paint container",
      "paint dabba",
      "paint tin",
      "varnish container"
    ],
    "aliases": [
      "paint tin dabba"
    ],
    "icon": "🎨",
    "description": "Container with leftover solvent or oil-based paint.",
    "whyCategory": "Contains volatile organic compounds (VOCs) and chemical solvents.",
    "instructions": [
      "Allow liquid paint residue to dry out using sand or sawdust before sealing.",
      "Mark clearly as Hazardous and hand to toxic waste collection."
    ],
    "dont": [
      "Never pour liquid paint into water drains or sewer sinks."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "paint-thinner",
    "name": "Paint Thinner",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "paint thinner",
      "turpentine",
      "solvent bottle"
    ],
    "aliases": [
      "thinner liquid"
    ],
    "icon": "🧪",
    "description": "Volatile solvent used for thinning oil paint.",
    "whyCategory": "Flammable toxic chemical solvent.",
    "instructions": [
      "Keep original warning bottle tightly capped.",
      "Hand over to household hazardous waste facility."
    ],
    "dont": [
      "Keep away from flames or sparks."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "solvent",
    "name": "Solvent",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "solvent",
      "industrial solvent",
      "degreaser chemical"
    ],
    "aliases": [
      "chemical solvent"
    ],
    "icon": "🧪",
    "description": "Chemical solvent liquid.",
    "whyCategory": "Toxic chemical.",
    "instructions": [
      "Store sealed; deliver to hazardous waste aggregator.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not pour in gutter."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "cleaning-chemical",
    "name": "Cleaning Chemical",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "cleaning chemical",
      "harpic",
      "acid cleaner",
      "floor cleaner chemical"
    ],
    "aliases": [
      "toilet cleaning acid"
    ],
    "icon": "🧪",
    "description": "Corrosive chemical cleaning solution.",
    "whyCategory": "Hazardous corrosive chemical.",
    "instructions": [
      "Keep cap tightly secured.",
      "Hand over to hazardous collection facility."
    ],
    "dont": [
      "Do not mix acid cleaner with bleach (produces toxic chlorine gas)."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "bleach-container",
    "name": "Bleach Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "bleach container",
      "clorox bottle",
      "sodium hypochlorite bottle"
    ],
    "aliases": [
      "bleach bottle"
    ],
    "icon": "🧪",
    "description": "Concentrated chlorine bleach container.",
    "whyCategory": "Corrosive chemical oxidizer.",
    "instructions": [
      "Rinse thoroughly after complete empty, or hand over hazardous chemical collector.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never mix bleach with ammonia or acids."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "strong-chemical-container",
    "name": "Strong Chemical Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "strong chemical container",
      "acid bottle",
      "industrial chemical bottle"
    ],
    "aliases": [
      "chemical dabba"
    ],
    "icon": "🧪",
    "description": "Container holding strong corrosive chemicals.",
    "whyCategory": "Toxic hazardous container.",
    "instructions": [
      "Keep warning label readable.",
      "Deliver to hazardous waste depot."
    ],
    "dont": [
      "Do not wash into storm drains."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "pesticide-container",
    "name": "Pesticide Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "pesticide container",
      "insecticide spray",
      "hit spray",
      "bug spray"
    ],
    "aliases": [
      "mosquito spray bottle"
    ],
    "icon": "☠️",
    "description": "Bottles or spray cans containing toxic chemical pest control agents.",
    "whyCategory": "Toxic chemical pesticide residue dangerous to health and soil.",
    "instructions": [
      "Keep original warning labels intact.",
      "Wrap in plastic bag marked Toxic Hazardous Waste.",
      "Hand over to hazardous collection facility."
    ],
    "dont": [
      "Never reuse pesticide bottles for storing household items or water."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "insecticide-container",
    "name": "Insecticide Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "insecticide container",
      "cockroach spray",
      "ant killer bottle"
    ],
    "aliases": [
      "insecticide bottle"
    ],
    "icon": "☠️",
    "description": "Chemical insecticide container.",
    "whyCategory": "Toxic pest control chemical.",
    "instructions": [
      "Wrap in plastic bag marked Hazardous; hand over to collection.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not puncture pressurized aerosol cans."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "weed-killer-container",
    "name": "Weed Killer Container",
    "category": "Hazardous",
    "subcategory": "Chemicals",
    "keywords": [
      "weed killer container",
      "herbicide bottle",
      "roundup container"
    ],
    "aliases": [
      "weedicide bottle"
    ],
    "icon": "☠️",
    "description": "Herbicide chemical container.",
    "whyCategory": "Toxic agricultural chemical.",
    "instructions": [
      "Keep sealed; hand over to hazardous waste collector.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wash into garden soil."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "fluorescent-tube",
    "name": "Fluorescent Tube",
    "category": "Hazardous",
    "subcategory": "Lamps",
    "keywords": [
      "fluorescent tube",
      "tube light",
      "tubelight",
      "fluorescent lamp"
    ],
    "aliases": [
      "straight tubelight"
    ],
    "icon": "💡",
    "description": "Glass fluorescent tube light.",
    "whyCategory": "Contains mercury vapor which is toxic to nervous systems if broken.",
    "instructions": [
      "Handle with extreme care to prevent glass breakage.",
      "Wrap intact tube in cardboard and deliver to mercury lamp recycling."
    ],
    "dont": [
      "Never crush tube lights into general trash."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "cfl-bulb",
    "name": "CFL Bulb",
    "category": "Hazardous",
    "subcategory": "Lamps",
    "keywords": [
      "cfl bulb",
      "compact fluorescent bulb",
      "cfl light"
    ],
    "aliases": [
      "cfl lamp"
    ],
    "icon": "💡",
    "description": "Compact fluorescent lamp bulb.",
    "whyCategory": "Contains toxic mercury vapor.",
    "instructions": [
      "Wrap unbroken bulb in paper and deposit at hazardous lamp recycler.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not break bulb glass indoors."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "mercury-containing-lamp",
    "name": "Mercury-containing Lamp",
    "category": "Hazardous",
    "subcategory": "Lamps",
    "keywords": [
      "mercury-containing lamp",
      "hid lamp",
      "mercury vapor bulb"
    ],
    "aliases": [
      "mercury lamp"
    ],
    "icon": "💡",
    "description": "Industrial mercury vapor lamp.",
    "whyCategory": "Hazardous mercury lamp.",
    "instructions": [
      "Deliver intact to hazardous lamp recycling center.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not shatter glass."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "damaged-fluorescent-lamp",
    "name": "Damaged Fluorescent Lamp",
    "category": "Hazardous",
    "subcategory": "Lamps",
    "keywords": [
      "damaged fluorescent lamp",
      "broken tube light",
      "cracked cfl"
    ],
    "aliases": [
      "broken tubelight"
    ],
    "icon": "💡",
    "description": "Broken or cracked fluorescent tube light.",
    "whyCategory": "Hazardous mercury exposure risk.",
    "instructions": [
      "Vent room for 15 minutes.",
      "Scoop glass shards carefully with cardboard into sealed plastic container labeled Hazardous Mercury."
    ],
    "dont": [
      "Do not vacuum broken mercury lamps (spreads mercury vapor)."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "expired-medicine",
    "name": "Expired Medicine",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "expired medicine",
      "drugs",
      "pills",
      "syrup bottle",
      "tablets",
      "dawa"
    ],
    "aliases": [
      "expired dawa"
    ],
    "icon": "💊",
    "description": "Outdated pharmaceutical tablets, capsules, or medicinal syrups.",
    "whyCategory": "Active pharmaceutical ingredients pollute water ecosystems if discarded improperly.",
    "instructions": [
      "Take to pharmacy medicine return drives if available.",
      "Mix solid pills with unpalatable waste and wrap in sealed container before disposal.",
      "Follow authorized medical/hazardous-waste disposal guidance."
    ],
    "dont": [
      "Do not flush antibiotics or prescription medicine down toilets or sinks.",
      "Do not leave loose pills accessible to children or stray animals."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "unused-medicine",
    "name": "Unused Medicine",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "unused medicine",
      "leftover pills",
      "extra medicine"
    ],
    "aliases": [
      "surplus dawa"
    ],
    "icon": "💊",
    "description": "Surplus unneeded prescription medication.",
    "whyCategory": "Active pharmaceutical product.",
    "instructions": [
      "Donate unexpired sealed medicine to verified medicine banks; or follow pharmacy take-back rules.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in street dustbins."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "medicine-packaging-with-residual-contents",
    "name": "Medicine Packaging with Residual Contents",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "medicine packaging with residual contents",
      "blister pack with pills",
      "half empty syrup bottle"
    ],
    "aliases": [
      "medicine strip scrap"
    ],
    "icon": "💊",
    "description": "Blister foil packs or bottles containing leftover medicine.",
    "whyCategory": "Hazardous medical pharmaceutical scrap.",
    "instructions": [
      "Hand over to medical hazardous waste collector.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dump in organic wet bin."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-bandage",
    "name": "Used Bandage",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "used bandage",
      "soiled bandage",
      "dressing scrap",
      "patti"
    ],
    "aliases": [
      "used patti"
    ],
    "icon": "🩺",
    "description": "Used wound dressing or adhesive bandage.",
    "whyCategory": "Bio-contaminated medical waste.",
    "instructions": [
      "Wrap securely in paper and place in Red Hazardous / Bio-waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw loose in open household trash."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-dressing",
    "name": "Used Dressing",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "used dressing",
      "cotton gauze scrap",
      "wound cotton"
    ],
    "aliases": [
      "soiled gauze"
    ],
    "icon": "🩺",
    "description": "Blood or fluid soiled medical gauze dressing.",
    "whyCategory": "Bio-contaminated material.",
    "instructions": [
      "Wrap in plastic liner and place in Red Bio-hazardous waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not touch soiled gauze without gloves."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-medical-gloves",
    "name": "Used Medical Gloves",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "used medical gloves",
      "latex gloves",
      "nitrile gloves",
      "rubber medical gloves"
    ],
    "aliases": [
      "soiled gloves"
    ],
    "icon": "🧤",
    "description": "Used disposable latex or nitrile gloves.",
    "whyCategory": "Potentially bio-contaminated glove.",
    "instructions": [
      "Bag securely in Red bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in dry plastic recycling."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "sharps-container",
    "name": "Sharps Container",
    "category": "Hazardous",
    "subcategory": "Medical/Pharma",
    "keywords": [
      "sharps container",
      "syringe bottle",
      "needle box"
    ],
    "aliases": [
      "sharps box"
    ],
    "icon": "💉",
    "description": "Puncture-proof box holding used needles.",
    "whyCategory": "Bio-hazardous sharp medical waste container.",
    "instructions": [
      "Seal container with heavy tape labeled SHARPS BIOHAZARD.",
      "Hand over to hospital or certified medical waste collector."
    ],
    "dont": [
      "Never throw loose syringes into plastic trash bags."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "sanitary-pad",
    "name": "Sanitary Pad",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "sanitary pad",
      "sanitary napkin",
      "used pad",
      "menstrual pad"
    ],
    "aliases": [
      "menstrual napkin"
    ],
    "icon": "🩺",
    "description": "Used sanitary hygiene napkin.",
    "whyCategory": "Bio-contaminated personal hygiene waste requiring hygienic disposal.",
    "instructions": [
      "Wrap securely in newspaper or brown paper wrapper.",
      "Mark wrapper with a red dot if municipal rules require.",
      "Place in Red or designated sanitary waste bin."
    ],
    "dont": [
      "Never flush sanitary pads down toilets.",
      "Do not throw loose unwrapped pads into open dustbins."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-diaper",
    "name": "Used Diaper",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "used diaper",
      "baby diaper",
      "adult diaper",
      "huggies",
      "pampers"
    ],
    "aliases": [
      "soiled diaper"
    ],
    "icon": "👶",
    "description": "Soiled baby or adult absorbent diaper.",
    "whyCategory": "Bio-contaminated waste.",
    "instructions": [
      "Roll up tightly and secure with side tapes.",
      "Wrap in newspaper or plastic bag before placing in Red/Sanitary bin."
    ],
    "dont": [
      "Do not flush diapers down toilets."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "adult-diaper",
    "name": "Adult Diaper",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "adult diaper",
      "incontinence pad",
      "elderly diaper"
    ],
    "aliases": [
      "adult soiled diaper"
    ],
    "icon": "👶",
    "description": "Soiled adult incontinence brief.",
    "whyCategory": "Bio-contaminated waste.",
    "instructions": [
      "Wrap in heavy paper bag; place in Red/Sanitary waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never flush."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "tissue-contaminated-with-bodily-fluids",
    "name": "Tissue Contaminated with Bodily Fluids",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "tissue contaminated with bodily fluids",
      "used tissue mucus",
      "blood tissue"
    ],
    "aliases": [
      "soiled tissue paper"
    ],
    "icon": "🧻",
    "description": "Tissue paper containing bodily fluids.",
    "whyCategory": "Bio-contaminated paper waste.",
    "instructions": [
      "Wrap in paper; place in Red Hazardous / Sanitary waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not put bio-contaminated tissues in paper recycling."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-mask",
    "name": "Used Mask",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "used mask",
      "surgical mask",
      "n95 mask",
      "face mask"
    ],
    "aliases": [
      "disposable mask"
    ],
    "icon": "😷",
    "description": "Used protective face mask.",
    "whyCategory": "Bio-contaminated hygiene product.",
    "instructions": [
      "Cut ear loops to protect wildlife; wrap in paper bag; place in Red Hazardous bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not litter masks on roads."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "disposable-hygiene-product",
    "name": "Disposable Hygiene Product",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "disposable hygiene product",
      "panty liner",
      "hygiene strip"
    ],
    "aliases": [
      "disposable pad"
    ],
    "icon": "🩺",
    "description": "Single-use hygiene product.",
    "whyCategory": "Sanitary waste.",
    "instructions": [
      "Wrap in paper and place in Red bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush down toilet."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "cotton-swab",
    "name": "Cotton Swab",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "cotton swab",
      "earbud swab",
      "q tip"
    ],
    "aliases": [
      "used earbud"
    ],
    "icon": "🧹",
    "description": "Used cotton swab stick.",
    "whyCategory": "Sanitary hygiene scrap.",
    "instructions": [
      "Wrap and place in Red bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush cotton swabs down toilets."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "used-cosmetic-tissue",
    "name": "Used Cosmetic Tissue",
    "category": "Hazardous",
    "subcategory": "Sanitary Waste",
    "keywords": [
      "used cosmetic tissue",
      "makeup wipe",
      "cleansing wipe"
    ],
    "aliases": [
      "wet wipe scrap"
    ],
    "icon": "🧻",
    "description": "Used makeup removal wet wipe or tissue.",
    "whyCategory": "Sanitary waste item.",
    "instructions": [
      "Place in Red/Sanitary dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush wet wipes down drain."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "broken-glass",
    "name": "Broken Glass",
    "category": "Hazardous",
    "subcategory": "Household",
    "keywords": [
      "broken glass",
      "shattered glass",
      "glass shards",
      "broken mirror"
    ],
    "aliases": [
      "glass tukda"
    ],
    "icon": "⚠️",
    "description": "Sharp glass shards from broken bottles or windows.",
    "whyCategory": "Physical hazard to sanitation workers requiring protective packaging.",
    "instructions": [
      "Wrap sharp broken glass fragments securely in thick newspaper or cardboard box.",
      "Label box clearly as SHARP BROKEN GLASS.",
      "Place in Red or designated bin per municipal rules."
    ],
    "dont": [
      "Never throw loose glass shards in soft plastic trash bags."
    ],
    "binColor": "Red Bin",
    "badgeBg": "bg-rose-50",
    "badgeText": "text-rose-800"
  },
  {
    "id": "chocolate-wrapper",
    "name": "Chocolate Wrapper",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "chocolate wrapper",
      "chocolate foil",
      "cadbury wrapper",
      "sweet plastic wrapper"
    ],
    "aliases": [
      "chocolate plastic film"
    ],
    "icon": "🍫",
    "description": "Metallized multi-layer plastic candy wrapper.",
    "whyCategory": "Non-recyclable multi-layer plastic packaging.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in organic wet waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "biscuit-wrapper",
    "name": "Biscuit Wrapper",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "biscuit wrapper",
      "biscuit packet",
      "parle g wrapper",
      "cookie bag"
    ],
    "aliases": [
      "biscuit plastic bag"
    ],
    "icon": "🍪",
    "description": "Multi-layer plastic snack packaging.",
    "whyCategory": "Non-recyclable film packaging.",
    "instructions": [
      "Put in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep away from wet food waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "snack-packet",
    "name": "Snack Packet",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "snack packet",
      "namkeen packet",
      "bhujia bag",
      "snack wrapper"
    ],
    "aliases": [
      "namkeen wrapper"
    ],
    "icon": "🍿",
    "description": "Multi-layer plastic snack pouch.",
    "whyCategory": "Dry plastic packaging.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw into wet waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "juice-carton",
    "name": "Juice Carton",
    "category": "Recyclable",
    "subcategory": "Packaging Waste",
    "keywords": [
      "juice carton",
      "tetra pak",
      "real juice carton",
      "tropicana carton"
    ],
    "aliases": [
      "paper juice carton"
    ],
    "icon": "🧃",
    "description": "Composite multi-layer paperboard carton (Tetra Pak).",
    "whyCategory": "Recyclable composite paper carton.",
    "instructions": [
      "Rinse inside with water, flatten carton, place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not discard unrinsed."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "beverage-carton",
    "name": "Beverage Carton",
    "category": "Recyclable",
    "subcategory": "Packaging Waste",
    "keywords": [
      "beverage carton",
      "tetra pak milk carton",
      "flavored milk box"
    ],
    "aliases": [
      "drink carton"
    ],
    "icon": "🧃",
    "description": "Multi-layer beverage carton.",
    "whyCategory": "Recyclable packaging.",
    "instructions": [
      "Rinse, flatten, and deposit in Yellow recycling bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw with wet food garbage."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "delivery-packaging",
    "name": "Delivery Packaging",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "delivery packaging",
      "amazon plastic sleeve",
      "courier bag"
    ],
    "aliases": [
      "plastic shipping envelope"
    ],
    "icon": "✉️",
    "description": "Plastic courier polybag or mailer.",
    "whyCategory": "Dry plastic packaging.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove paper shipping label if separable."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "bubble-wrap",
    "name": "Bubble Wrap",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "bubble wrap",
      "air bubble plastic",
      "packing bubble sheet"
    ],
    "aliases": [
      "bubble packing sheet"
    ],
    "icon": "🫧",
    "description": "Low-density plastic protective bubble film.",
    "whyCategory": "Dry plastic packaging.",
    "instructions": [
      "Pop bubbles to save space; deposit in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "foam-packaging",
    "name": "Foam Packaging",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "foam packaging",
      "styrofoam block",
      "thermocol packaging",
      "expanded polystyrene"
    ],
    "aliases": [
      "thermocol block"
    ],
    "icon": "📦",
    "description": "Expanded polystyrene foam cushioning block.",
    "whyCategory": "Non-recyclable light synthetic foam.",
    "instructions": [
      "Break into manageable blocks; deposit in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn thermocol (releases toxic gases)."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "thermocol-packaging",
    "name": "Thermocol Packaging",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "thermocol packaging",
      "thermocol box",
      "styrofoam container"
    ],
    "aliases": [
      "thermocol tray"
    ],
    "icon": "📦",
    "description": "Rigid white thermocol buffer sheet.",
    "whyCategory": "Non-recyclable synthetic foam.",
    "instructions": [
      "Place in Blue dry bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never burn thermocol."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "shipping-envelope",
    "name": "Shipping Envelope",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "shipping envelope",
      "paper mailer",
      "padded envelope"
    ],
    "aliases": [
      "courier paper envelope"
    ],
    "icon": "✉️",
    "description": "Paper shipping mailer.",
    "whyCategory": "Dry paper packaging.",
    "instructions": [
      "Place clean paper envelope in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "If plastic padded, put in Dry plastic waste."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "courier-packaging",
    "name": "Courier Packaging",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "courier packaging",
      "parcel box",
      "parcel plastic bag"
    ],
    "aliases": [
      "courier parcel wrap"
    ],
    "icon": "📦",
    "description": "Mixed courier outer wrap.",
    "whyCategory": "Dry packaging material.",
    "instructions": [
      "Separate paper from plastic and place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix wet food."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "lotion-bottle",
    "name": "Lotion Bottle",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "lotion bottle",
      "body lotion bottle",
      "moisturizer container"
    ],
    "aliases": [
      "plastic lotion bottle"
    ],
    "icon": "🧴",
    "description": "Rigid HDPE or PET plastic cream bottle.",
    "whyCategory": "Recyclable plastic container.",
    "instructions": [
      "Rinse out lotion remnants; replace pump lid; place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw full of cream."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "soap-wrapper",
    "name": "Soap Wrapper",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "soap wrapper",
      "soap paper wrapper",
      "soap plastic film"
    ],
    "aliases": [
      "lux soap wrapper"
    ],
    "icon": "🧼",
    "description": "Paper or plastic wrapper from bath soap.",
    "whyCategory": "Dry packaging.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "soap-box",
    "name": "Soap Box",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "soap box",
      "paper soap carton",
      "soap box cardboard"
    ],
    "aliases": [
      "soap carton"
    ],
    "icon": "🧼",
    "description": "Thin paperboard box for bar soap.",
    "whyCategory": "Dry paperboard packaging.",
    "instructions": [
      "Flatten box into Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wet."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "toothpaste-tube",
    "name": "Toothpaste Tube",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "toothpaste tube",
      "colgate tube",
      "dental cream tube"
    ],
    "aliases": [
      "plastic toothpaste tube"
    ],
    "icon": "🪥",
    "description": "Multi-layer plastic laminated tube.",
    "whyCategory": "Non-recyclable composite plastic tube.",
    "instructions": [
      "Squeeze out all toothpaste; place cap on; deposit in Blue dry waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not flush."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "toothbrush",
    "name": "Toothbrush",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "toothbrush",
      "plastic toothbrush",
      "dental brush"
    ],
    "aliases": [
      "old toothbrush"
    ],
    "icon": "🪥",
    "description": "Plastic handle manual toothbrush.",
    "whyCategory": "Non-recyclable multi-material plastic.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in organic bin."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "cosmetic-container",
    "name": "Cosmetic Container",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "cosmetic container",
      "makeup jar",
      "cream tub"
    ],
    "aliases": [
      "plastic cosmetic tub"
    ],
    "icon": "💄",
    "description": "Plastic or glass makeup jar.",
    "whyCategory": "Recyclable container.",
    "instructions": [
      "Wipe clean and place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw dirty oily makeup in clean paper."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "perfume-bottle",
    "name": "Perfume Bottle",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "perfume bottle",
      "fragrance bottle",
      "kanch perfume bottle"
    ],
    "aliases": [
      "glass perfume bottle"
    ],
    "icon": "🧴",
    "description": "Decorative glass spray bottle.",
    "whyCategory": "Recyclable glass.",
    "instructions": [
      "Rinse clean; place glass bottle in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not shatter glass."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "cream-container",
    "name": "Cream Container",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "cream container",
      "face cream tub",
      "cold cream jar"
    ],
    "aliases": [
      "plastic cream dabba"
    ],
    "icon": "🧴",
    "description": "Small plastic or glass cream jar.",
    "whyCategory": "Recyclable container.",
    "instructions": [
      "Wipe clean and place in Yellow bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "makeup-container",
    "name": "Makeup Container",
    "category": "Dry",
    "subcategory": "Personal Care",
    "keywords": [
      "makeup container",
      "compact powder case",
      "lipstick tube"
    ],
    "aliases": [
      "cosmetic compact"
    ],
    "icon": "💄",
    "description": "Plastic compact case or lipstick container.",
    "whyCategory": "Mixed dry plastic packaging.",
    "instructions": [
      "Deposit in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "deodorant-container",
    "name": "Deodorant Container",
    "category": "Recyclable",
    "subcategory": "Personal Care",
    "keywords": [
      "deodorant container",
      "spray bottle deo",
      "metal deo can",
      "axe spray"
    ],
    "aliases": [
      "aluminium deo spray can"
    ],
    "icon": "🥫",
    "description": "Aluminium pressurized spray aerosol can.",
    "whyCategory": "Recyclable aluminum metal.",
    "instructions": [
      "Ensure aerosol can is completely empty of gas; deposit in Yellow metal recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Never puncture or incinerate pressurized aerosol spray cans."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800"
  },
  {
    "id": "marker",
    "name": "Marker",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "marker",
      "whiteboard marker",
      "permanent marker"
    ],
    "aliases": [
      "sketch pen"
    ],
    "icon": "🖊️",
    "description": "Plastic body marker pen.",
    "whyCategory": "Dry plastic school scrap.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "highlighter",
    "name": "Highlighter",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "highlighter",
      "fluorescent marker",
      "neon highlighter"
    ],
    "aliases": [
      "yellow highlighter"
    ],
    "icon": "🖊️",
    "description": "Plastic body highlighter pen.",
    "whyCategory": "Dry plastic office scrap.",
    "instructions": [
      "Place in Blue dry waste bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "exam-paper",
    "name": "Exam Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "exam paper",
      "test paper",
      "answer sheet"
    ],
    "aliases": [
      "question paper"
    ],
    "icon": "📄",
    "description": "Writing paper answer sheets.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Bundle into Blue paper bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not wet."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "assignment-paper",
    "name": "Assignment Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "assignment paper",
      "project paper",
      "homework sheet"
    ],
    "aliases": [
      "assignment page"
    ],
    "icon": "📝",
    "description": "Paper assignment pages.",
    "whyCategory": "Dry paper waste.",
    "instructions": [
      "Place in Blue paper bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove plastic file covers."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "printed-notes",
    "name": "Printed Notes",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "printed notes",
      "study notes",
      "lecture printout"
    ],
    "aliases": [
      "study material"
    ],
    "icon": "📑",
    "description": "Printed study pages.",
    "whyCategory": "Dry paper.",
    "instructions": [
      "Bundle in Blue dry paper bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not soil."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "stapler",
    "name": "Stapler",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "stapler",
      "office stapler",
      "mini stapler"
    ],
    "aliases": [
      "metal plastic stapler"
    ],
    "icon": "📎",
    "description": "Broken plastic/metal desktop stapler.",
    "whyCategory": "Mixed dry office hardware.",
    "instructions": [
      "Place in Blue dry bin or scrap metal if pure metal.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw loose in organic bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "staples",
    "name": "Staples",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "staples",
      "staple pins",
      "metal staple pin"
    ],
    "aliases": [
      "used staple pin"
    ],
    "icon": "📎",
    "description": "Small wire metal staple pins.",
    "whyCategory": "Dry metal scrap.",
    "instructions": [
      "Collect inside paper envelope or tin can before placing in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not scatter loose."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "paper-clip",
    "name": "Paper Clip",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "paper clip",
      "u pin",
      "metal paper clip"
    ],
    "aliases": [
      "wire clip"
    ],
    "icon": "📎",
    "description": "Steel wire paper clip.",
    "whyCategory": "Recyclable wire metal.",
    "instructions": [
      "Collect in small box and deposit in metal scrap/Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw in organic bin."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "chart-paper",
    "name": "Chart Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "chart paper",
      "drawing chart",
      "poster chart"
    ],
    "aliases": [
      "color chart paper"
    ],
    "icon": "📜",
    "description": "Thick paper chart sheet.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Roll or fold flat and place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove glitter or plastic laminate."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "poster-paper",
    "name": "Poster Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "poster paper",
      "display paper",
      "art poster"
    ],
    "aliases": [
      "printed poster sheet"
    ],
    "icon": "🖼️",
    "description": "Heavy paper poster.",
    "whyCategory": "Dry paper.",
    "instructions": [
      "Place in Blue paper recycling.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Remove tape."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "glue-container",
    "name": "Glue Container",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "glue container",
      "fevicol bottle",
      "glue stick tube"
    ],
    "aliases": [
      "plastic glue bottle"
    ],
    "icon": "🧴",
    "description": "Plastic adhesive bottle or glue stick tube.",
    "whyCategory": "Dry plastic container.",
    "instructions": [
      "Rinse dry glue residue; place in Blue bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw full glue bottle."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "art-paper",
    "name": "Art Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "art paper",
      "drawing paper",
      "sketchbook sheet"
    ],
    "aliases": [
      "craft paper sheet"
    ],
    "icon": "🎨",
    "description": "Thick paper drawing sheet.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Deposit in Blue paper bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not soil with wet paint."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "craft-paper",
    "name": "Craft Paper",
    "category": "Dry",
    "subcategory": "School / Office",
    "keywords": [
      "craft paper",
      "origami paper",
      "color paper"
    ],
    "aliases": [
      "craft paper scrap"
    ],
    "icon": "✂️",
    "description": "Colored paper scraps.",
    "whyCategory": "Dry paper material.",
    "instructions": [
      "Place in Blue paper bin.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "wood-scrap",
    "name": "Wood Scrap",
    "category": "Dry",
    "subcategory": "Construction",
    "keywords": [
      "wood scrap",
      "wooden board fragment",
      "plywood piece",
      "timber scrap"
    ],
    "aliases": [
      "wooden timber piece"
    ],
    "icon": "🪵",
    "description": "Clean untreated wood fragment.",
    "whyCategory": "Dry wood waste.",
    "instructions": [
      "Hand over to wood recyclers or place in Blue dry waste.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn chemically treated/painted wood indoors."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "broken-tile",
    "name": "Broken Tile",
    "category": "Dry",
    "subcategory": "Construction",
    "keywords": [
      "broken tile",
      "ceramic tile fragment",
      "floor tile tukda"
    ],
    "aliases": [
      "broken ceramic tile"
    ],
    "icon": "🧱",
    "description": "Fragment of ceramic floor or wall tile.",
    "whyCategory": "Inert mineral construction debris.",
    "instructions": [
      "Take to municipal C&D (Construction & Demolition) waste facility.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not dump in regular household garbage bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "brick-fragment",
    "name": "Brick Fragment",
    "category": "Dry",
    "subcategory": "Construction",
    "keywords": [
      "brick fragment",
      "broken brick",
      "eet tukda"
    ],
    "aliases": [
      "red brick piece"
    ],
    "icon": "🧱",
    "description": "Broken clay brick fragment.",
    "whyCategory": "Inert construction debris.",
    "instructions": [
      "Take to C&D waste collection site.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix with household organic garbage."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "concrete-fragment",
    "name": "Concrete Fragment",
    "category": "Dry",
    "subcategory": "Construction",
    "keywords": [
      "concrete fragment",
      "cement piece",
      "broken concrete"
    ],
    "aliases": [
      "concrete debris"
    ],
    "icon": "🧱",
    "description": "Cured cement or concrete debris fragment.",
    "whyCategory": "Inert construction waste.",
    "instructions": [
      "Deliver to authorized C&D processing center.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not overload municipal dustbins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "plasterboard",
    "name": "Plasterboard",
    "category": "Dry",
    "subcategory": "Construction",
    "keywords": [
      "plasterboard",
      "gypsum board",
      "drywall fragment"
    ],
    "aliases": [
      "plaster sheet scrap"
    ],
    "icon": "🧱",
    "description": "Gypsum drywall board piece.",
    "whyCategory": "Dry construction waste.",
    "instructions": [
      "Take to C&D collection depot.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep dry."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800"
  },
  {
    "id": "box",
    "name": "Box (Generic)",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "box (generic)",
      "generic box",
      "storage box"
    ],
    "aliases": [
      "cardboard or plastic box"
    ],
    "icon": "📦",
    "description": "Generic box packaging (cardboard or plastic).",
    "whyCategory": "Disambiguation required to classify exact material (Cardboard Box vs Plastic Box).",
    "instructions": [
      "Determine whether material is paperboard or rigid plastic.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not mix oily cardboard with clean paper."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "cardboard-box",
      "plastic-food-container",
      "shoe-box"
    ]
  },
  {
    "id": "container",
    "name": "Container (Generic)",
    "category": "Recyclable",
    "subcategory": "Packaging Waste",
    "keywords": [
      "container (generic)",
      "generic container",
      "storage container"
    ],
    "aliases": [
      "plastic or glass container"
    ],
    "icon": "🫙",
    "description": "Generic storage container (plastic, glass, or metal).",
    "whyCategory": "Disambiguation required to determine material type.",
    "instructions": [
      "Check if container is Plastic, Glass, or Metal.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Rinse contents before recycling."
    ],
    "binColor": "Yellow Bin",
    "badgeBg": "bg-teal-50",
    "badgeText": "text-teal-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "plastic-container",
      "glass-container",
      "metal-container"
    ]
  },
  {
    "id": "cup",
    "name": "Cup (Generic)",
    "category": "Dry",
    "subcategory": "Household Waste",
    "keywords": [
      "cup (generic)",
      "generic cup",
      "drinking cup"
    ],
    "aliases": [
      "ceramic or plastic cup"
    ],
    "icon": "☕",
    "description": "Generic drinking cup (paper, plastic, or ceramic).",
    "whyCategory": "Disambiguation required for correct disposal stream.",
    "instructions": [
      "Identify if cup is Ceramic, Plastic, or Paper.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not throw broken ceramics into paper bin."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "paper-receipt",
      "plastic-mug",
      "steel-utensil"
    ]
  },
  {
    "id": "bag",
    "name": "Bag (Generic)",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "bag (generic)",
      "generic bag",
      "carry bag"
    ],
    "aliases": [
      "paper or plastic bag"
    ],
    "icon": "🛍️",
    "description": "Generic carry bag (paper, cotton, or plastic).",
    "whyCategory": "Disambiguation required to sort material.",
    "instructions": [
      "Sort Paper Bag to Dry Paper, Plastic Bag to Dry Plastic, Cotton Bag to Textile.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Do not burn plastic bags."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "paper-bag",
      "delivery-packaging",
      "old-cotton-cloth"
    ]
  },
  {
    "id": "wrapper",
    "name": "Wrapper (Generic)",
    "category": "Dry",
    "subcategory": "Packaging Waste",
    "keywords": [
      "wrapper (generic)",
      "generic wrapper",
      "food wrapper"
    ],
    "aliases": [
      "snack or paper wrapper"
    ],
    "icon": "🍬",
    "description": "Generic food or product wrapper.",
    "whyCategory": "Disambiguation required for paper vs plastic wrapper.",
    "instructions": [
      "Identify if wrapper is Paper or Multi-layer plastic film.",
      "Follow your local waste collection rules."
    ],
    "dont": [
      "Keep out of wet food bins."
    ],
    "binColor": "Blue Bin",
    "badgeBg": "bg-sky-50",
    "badgeText": "text-sky-800",
    "isAmbiguous": true,
    "ambiguousOptions": [
      "biscuit-wrapper",
      "chips-packet",
      "paper-wrapping"
    ]
  }
];
