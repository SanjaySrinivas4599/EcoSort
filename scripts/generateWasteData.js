import fs from 'fs';
import path from 'path';

function createItem(id, name, category, subcategory, keywords, aliases, icon, description, whyCategory, instructions, dont, extra = {}) {
  const binMap = {
    Wet: { binColor: 'Green Bin', badgeBg: 'bg-emerald-50', badgeText: 'text-emerald-800' },
    Dry: { binColor: 'Blue Bin', badgeBg: 'bg-sky-50', badgeText: 'text-sky-800' },
    Recyclable: { binColor: 'Yellow Bin', badgeBg: 'bg-teal-50', badgeText: 'text-teal-800' },
    'E-Waste': { binColor: 'Orange Bin', badgeBg: 'bg-amber-50', badgeText: 'text-amber-800' },
    Hazardous: { binColor: 'Red Bin', badgeBg: 'bg-rose-50', badgeText: 'text-rose-800' },
  };

  const binInfo = binMap[category] || binMap['Dry'];

  return {
    id,
    name,
    category,
    subcategory,
    keywords: Array.from(new Set([name.toLowerCase(), ...keywords.map(k => k.toLowerCase())])),
    aliases: Array.from(new Set(aliases.map(a => a.toLowerCase()))),
    icon,
    description,
    whyCategory,
    instructions: instructions.length >= 2 ? instructions : [...instructions, 'Follow your local waste collection rules.'],
    dont: dont.length >= 1 ? dont : ['Do not mix with incompatible waste bins.'],
    binColor: binInfo.binColor,
    badgeBg: binInfo.badgeBg,
    badgeText: binInfo.badgeText,
    ...extra
  };
}

// Read existing generated items from file if present, or rebuild whole array
const existingRaw = fs.readFileSync('src/data/wasteData.ts', 'utf8');
const jsonMatch = existingRaw.match(/export const wasteData: WasteItem\[\] = (\[[\s\S]*\]);/);
const currentItems = jsonMatch ? JSON.parse(jsonMatch[1]) : [];

const additionalItemsRaw = [
  // School / Office / Packaging / Personal Care / Construction / Pet
  ["chocolate-wrapper", "Chocolate Wrapper", "Dry", "Packaging Waste", ["chocolate foil", "cadbury wrapper", "sweet plastic wrapper"], ["chocolate plastic film"], "🍫", "Metallized multi-layer plastic candy wrapper.", "Non-recyclable multi-layer plastic packaging.", ["Place in Blue dry waste bin."], ["Do not throw in organic wet waste."]],
  ["biscuit-wrapper", "Biscuit Wrapper", "Dry", "Packaging Waste", ["biscuit packet", "parle g wrapper", "cookie bag"], ["biscuit plastic bag"], "🍪", "Multi-layer plastic snack packaging.", "Non-recyclable film packaging.", ["Put in Blue dry bin."], ["Keep away from wet food waste."]],
  ["snack-packet", "Snack Packet", "Dry", "Packaging Waste", ["namkeen packet", "bhujia bag", "snack wrapper"], ["namkeen wrapper"], "🍿", "Multi-layer plastic snack pouch.", "Dry plastic packaging.", ["Place in Blue dry bin."], ["Do not throw into wet waste."]],
  ["juice-carton", "Juice Carton", "Recyclable", "Packaging Waste", ["tetra pak", "real juice carton", "tropicana carton"], ["paper juice carton"], "🧃", "Composite multi-layer paperboard carton (Tetra Pak).", "Recyclable composite paper carton.", ["Rinse inside with water, flatten carton, place in Yellow bin."], ["Do not discard unrinsed."]],
  ["beverage-carton", "Beverage Carton", "Recyclable", "Packaging Waste", ["tetra pak milk carton", "flavored milk box"], ["drink carton"], "🧃", "Multi-layer beverage carton.", "Recyclable packaging.", ["Rinse, flatten, and deposit in Yellow recycling bin."], ["Do not throw with wet food garbage."]],
  ["delivery-packaging", "Delivery Packaging", "Dry", "Packaging Waste", ["amazon plastic sleeve", "courier bag"], ["plastic shipping envelope"], "✉️", "Plastic courier polybag or mailer.", "Dry plastic packaging.", ["Place in Blue dry waste bin."], ["Remove paper shipping label if separable."]],
  ["bubble-wrap", "Bubble Wrap", "Dry", "Packaging Waste", ["air bubble plastic", "packing bubble sheet"], ["bubble packing sheet"], "🫧", "Low-density plastic protective bubble film.", "Dry plastic packaging.", ["Pop bubbles to save space; deposit in Blue dry bin."], ["Do not burn plastic."]],
  ["foam-packaging", "Foam Packaging", "Dry", "Packaging Waste", ["styrofoam block", "thermocol packaging", "expanded polystyrene"], ["thermocol block"], "📦", "Expanded polystyrene foam cushioning block.", "Non-recyclable light synthetic foam.", ["Break into manageable blocks; deposit in Blue dry bin."], ["Do not burn thermocol (releases toxic gases)."]],
  ["thermocol-packaging", "Thermocol Packaging", "Dry", "Packaging Waste", ["thermocol box", "styrofoam container"], ["thermocol tray"], "📦", "Rigid white thermocol buffer sheet.", "Non-recyclable synthetic foam.", ["Place in Blue dry bin."], ["Never burn thermocol."]],
  ["shipping-envelope", "Shipping Envelope", "Dry", "Packaging Waste", ["paper mailer", "padded envelope"], ["courier paper envelope"], "✉️", "Paper shipping mailer.", "Dry paper packaging.", ["Place clean paper envelope in Blue bin."], ["If plastic padded, put in Dry plastic waste."]],
  ["courier-packaging", "Courier Packaging", "Dry", "Packaging Waste", ["parcel box", "parcel plastic bag"], ["courier parcel wrap"], "📦", "Mixed courier outer wrap.", "Dry packaging material.", ["Separate paper from plastic and place in Blue bin."], ["Do not mix wet food."]],

  // Personal Care & Household
  ["lotion-bottle", "Lotion Bottle", "Recyclable", "Personal Care", ["body lotion bottle", "moisturizer container"], ["plastic lotion bottle"], "🧴", "Rigid HDPE or PET plastic cream bottle.", "Recyclable plastic container.", ["Rinse out lotion remnants; replace pump lid; place in Yellow bin."], ["Do not throw full of cream."]],
  ["soap-wrapper", "Soap Wrapper", "Dry", "Personal Care", ["soap paper wrapper", "soap plastic film"], ["lux soap wrapper"], "🧼", "Paper or plastic wrapper from bath soap.", "Dry packaging.", ["Place in Blue dry waste bin."], ["Keep dry."]],
  ["soap-box", "Soap Box", "Dry", "Personal Care", ["paper soap carton", "soap box cardboard"], ["soap carton"], "🧼", "Thin paperboard box for bar soap.", "Dry paperboard packaging.", ["Flatten box into Blue bin."], ["Do not wet."]],
  ["toothpaste-tube", "Toothpaste Tube", "Dry", "Personal Care", ["colgate tube", "dental cream tube"], ["plastic toothpaste tube"], "🪥", "Multi-layer plastic laminated tube.", "Non-recyclable composite plastic tube.", ["Squeeze out all toothpaste; place cap on; deposit in Blue dry waste."], ["Do not flush."]],
  ["toothbrush", "Toothbrush", "Dry", "Personal Care", ["plastic toothbrush", "dental brush"], ["old toothbrush"], "🪥", "Plastic handle manual toothbrush.", "Non-recyclable multi-material plastic.", ["Place in Blue dry waste bin."], ["Do not throw in organic bin."]],
  ["cosmetic-container", "Cosmetic Container", "Recyclable", "Personal Care", ["makeup jar", "cream tub"], ["plastic cosmetic tub"], "💄", "Plastic or glass makeup jar.", "Recyclable container.", ["Wipe clean and place in Yellow bin."], ["Do not throw dirty oily makeup in clean paper."]],
  ["perfume-bottle", "Perfume Bottle", "Recyclable", "Personal Care", ["fragrance bottle", "kanch perfume bottle"], ["glass perfume bottle"], "🧴", "Decorative glass spray bottle.", "Recyclable glass.", ["Rinse clean; place glass bottle in Yellow bin."], ["Do not shatter glass."]],
  ["cream-container", "Cream Container", "Recyclable", "Personal Care", ["face cream tub", "cold cream jar"], ["plastic cream dabba"], "🧴", "Small plastic or glass cream jar.", "Recyclable container.", ["Wipe clean and place in Yellow bin."], ["Do not burn."]],
  ["makeup-container", "Makeup Container", "Dry", "Personal Care", ["compact powder case", "lipstick tube"], ["cosmetic compact"], "💄", "Plastic compact case or lipstick container.", "Mixed dry plastic packaging.", ["Deposit in Blue dry waste bin."], ["Do not burn."]],
  ["deodorant-container", "Deodorant Container", "Recyclable", "Personal Care", ["spray bottle deo", "metal deo can", "axe spray"], ["aluminium deo spray can"], "🥫", "Aluminium pressurized spray aerosol can.", "Recyclable aluminum metal.", ["Ensure aerosol can is completely empty of gas; deposit in Yellow metal recycling."], ["Never puncture or incinerate pressurized aerosol spray cans."]],

  // School / College / Office
  ["marker", "Marker", "Dry", "School / Office", ["whiteboard marker", "permanent marker"], ["sketch pen"], "🖊️", "Plastic body marker pen.", "Dry plastic school scrap.", ["Place in Blue dry waste bin."], ["Do not burn."]],
  ["highlighter", "Highlighter", "Dry", "School / Office", ["fluorescent marker", "neon highlighter"], ["yellow highlighter"], "🖊️", "Plastic body highlighter pen.", "Dry plastic office scrap.", ["Place in Blue dry waste bin."], ["Do not burn."]],
  ["exam-paper", "Exam Paper", "Dry", "School / Office", ["test paper", "answer sheet"], ["question paper"], "📄", "Writing paper answer sheets.", "Dry paper material.", ["Bundle into Blue paper bin."], ["Do not wet."]],
  ["assignment-paper", "Assignment Paper", "Dry", "School / Office", ["project paper", "homework sheet"], ["assignment page"], "📝", "Paper assignment pages.", "Dry paper waste.", ["Place in Blue paper bin."], ["Remove plastic file covers."]],
  ["printed-notes", "Printed Notes", "Dry", "School / Office", ["study notes", "lecture printout"], ["study material"], "📑", "Printed study pages.", "Dry paper.", ["Bundle in Blue dry paper bin."], ["Do not soil."]],
  ["stapler", "Stapler", "Dry", "School / Office", ["office stapler", "mini stapler"], ["metal plastic stapler"], "📎", "Broken plastic/metal desktop stapler.", "Mixed dry office hardware.", ["Place in Blue dry bin or scrap metal if pure metal."], ["Do not throw loose in organic bins."]],
  ["staples", "Staples", "Dry", "School / Office", ["staple pins", "metal staple pin"], ["used staple pin"], "📎", "Small wire metal staple pins.", "Dry metal scrap.", ["Collect inside paper envelope or tin can before placing in Blue bin."], ["Do not scatter loose."]],
  ["paper-clip", "Paper Clip", "Dry", "School / Office", ["u pin", "metal paper clip"], ["wire clip"], "📎", "Steel wire paper clip.", "Recyclable wire metal.", ["Collect in small box and deposit in metal scrap/Blue bin."], ["Do not throw in organic bin."]],
  ["chart-paper", "Chart Paper", "Dry", "School / Office", ["drawing chart", "poster chart"], ["color chart paper"], "📜", "Thick paper chart sheet.", "Dry paper material.", ["Roll or fold flat and place in Blue bin."], ["Remove glitter or plastic laminate."]],
  ["poster-paper", "Poster Paper", "Dry", "School / Office", ["display paper", "art poster"], ["printed poster sheet"], "🖼️", "Heavy paper poster.", "Dry paper.", ["Place in Blue paper recycling."], ["Remove tape."]],
  ["glue-container", "Glue Container", "Dry", "School / Office", ["fevicol bottle", "glue stick tube"], ["plastic glue bottle"], "🧴", "Plastic adhesive bottle or glue stick tube.", "Dry plastic container.", ["Rinse dry glue residue; place in Blue bin."], ["Do not throw full glue bottle."]],
  ["art-paper", "Art Paper", "Dry", "School / Office", ["drawing paper", "sketchbook sheet"], ["craft paper sheet"], "🎨", "Thick paper drawing sheet.", "Dry paper material.", ["Deposit in Blue paper bin."], ["Do not soil with wet paint."]],
  ["craft-paper", "Craft Paper", "Dry", "School / Office", ["origami paper", "color paper"], ["craft paper scrap"], "✂️", "Colored paper scraps.", "Dry paper material.", ["Place in Blue paper bin."], ["Keep dry."]],

  // Construction / Household / Ambiguous
  ["wood-scrap", "Wood Scrap", "Dry", "Construction", ["wooden board fragment", "plywood piece", "timber scrap"], ["wooden timber piece"], "🪵", "Clean untreated wood fragment.", "Dry wood waste.", ["Hand over to wood recyclers or place in Blue dry waste."], ["Do not burn chemically treated/painted wood indoors."]],
  ["broken-tile", "Broken Tile", "Dry", "Construction", ["ceramic tile fragment", "floor tile tukda"], ["broken ceramic tile"], "🧱", "Fragment of ceramic floor or wall tile.", "Inert mineral construction debris.", ["Take to municipal C&D (Construction & Demolition) waste facility."], ["Do not dump in regular household garbage bins."]],
  ["brick-fragment", "Brick Fragment", "Dry", "Construction", ["broken brick", "eet tukda"], ["red brick piece"], "🧱", "Broken clay brick fragment.", "Inert construction debris.", ["Take to C&D waste collection site."], ["Do not mix with household organic garbage."]],
  ["concrete-fragment", "Concrete Fragment", "Dry", "Construction", ["cement piece", "broken concrete"], ["concrete debris"], "🧱", "Cured cement or concrete debris fragment.", "Inert construction waste.", ["Deliver to authorized C&D processing center."], ["Do not overload municipal dustbins."]],
  ["plasterboard", "Plasterboard", "Dry", "Construction", ["gypsum board", "drywall fragment"], ["plaster sheet scrap"], "🧱", "Gypsum drywall board piece.", "Dry construction waste.", ["Take to C&D collection depot."], ["Keep dry."]],

  ["box", "Box (Generic)", "Dry", "Packaging Waste", ["generic box", "storage box"], ["cardboard or plastic box"], "📦", "Generic box packaging (cardboard or plastic).", "Disambiguation required to classify exact material (Cardboard Box vs Plastic Box).", ["Determine whether material is paperboard or rigid plastic."], ["Do not mix oily cardboard with clean paper."], { isAmbiguous: true, ambiguousOptions: ["cardboard-box", "plastic-food-container", "shoe-box"] }],
  ["container", "Container (Generic)", "Recyclable", "Packaging Waste", ["generic container", "storage container"], ["plastic or glass container"], "🫙", "Generic storage container (plastic, glass, or metal).", "Disambiguation required to determine material type.", ["Check if container is Plastic, Glass, or Metal."], ["Rinse contents before recycling."], { isAmbiguous: true, ambiguousOptions: ["plastic-container", "glass-container", "metal-container"] }],
  ["cup", "Cup (Generic)", "Dry", "Household Waste", ["generic cup", "drinking cup"], ["ceramic or plastic cup"], "☕", "Generic drinking cup (paper, plastic, or ceramic).", "Disambiguation required for correct disposal stream.", ["Identify if cup is Ceramic, Plastic, or Paper."], ["Do not throw broken ceramics into paper bin."], { isAmbiguous: true, ambiguousOptions: ["paper-receipt", "plastic-mug", "steel-utensil"] }],
  ["bag", "Bag (Generic)", "Dry", "Packaging Waste", ["generic bag", "carry bag"], ["paper or plastic bag"], "🛍️", "Generic carry bag (paper, cotton, or plastic).", "Disambiguation required to sort material.", ["Sort Paper Bag to Dry Paper, Plastic Bag to Dry Plastic, Cotton Bag to Textile."], ["Do not burn plastic bags."], { isAmbiguous: true, ambiguousOptions: ["paper-bag", "delivery-packaging", "old-cotton-cloth"] }],
  ["wrapper", "Wrapper (Generic)", "Dry", "Packaging Waste", ["generic wrapper", "food wrapper"], ["snack or paper wrapper"], "🍬", "Generic food or product wrapper.", "Disambiguation required for paper vs plastic wrapper.", ["Identify if wrapper is Paper or Multi-layer plastic film."], ["Keep out of wet food bins."], { isAmbiguous: true, ambiguousOptions: ["biscuit-wrapper", "chips-packet", "paper-wrapping"] }],
];

const newItems = additionalItemsRaw.map(args => createItem(...args));

// Merge avoiding duplicate IDs
const existingIds = new Set(currentItems.map(i => i.id));
newItems.forEach(item => {
  if (!existingIds.has(item.id)) {
    currentItems.push(item);
    existingIds.add(item.id);
  }
});

const fileHeader = `export type WasteCategory = 'Wet' | 'Dry' | 'Recyclable' | 'E-Waste' | 'Hazardous';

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

export const wasteData: WasteItem[] = `;

const outputPath = path.resolve('src/data/wasteData.ts');
fs.writeFileSync(outputPath, fileHeader + JSON.stringify(currentItems, null, 2) + ';\n');

console.log(`Successfully compiled dataset with ${currentItems.length} distinct waste items in ${outputPath}`);

