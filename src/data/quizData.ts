export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  categoryHint?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Where should a banana peel generally go?',
    options: ['Wet Waste', 'E-Waste', 'Hazardous Waste', 'Dry Waste'],
    correctIndex: 0,
    explanation: 'Banana peels are 100% organic waste that biodegrades naturally into nutrient-rich compost.',
    categoryHint: 'Wet'
  },
  {
    id: 'q2',
    question: 'Which item requires specialized e-waste disposal channels?',
    options: ['Newspaper', 'Mobile phone', 'Banana peel', 'Cardboard box'],
    correctIndex: 1,
    explanation: 'Mobile phones contain heavy metals, circuit boards, and lithium batteries requiring dedicated e-waste recycling.',
    categoryHint: 'E-Waste'
  },
  {
    id: 'q3',
    question: 'Why should household batteries NOT be placed in ordinary garbage bins?',
    options: [
      'They biodegrade too quickly',
      'They contain toxic heavy metals that leach into soil and groundwater',
      'They turn into organic compost',
      'They dissolve in rainwater'
    ],
    correctIndex: 1,
    explanation: 'Batteries contain corrosive chemicals and heavy metals (zinc, lead, lithium) that leach into soil if landfilled.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q4',
    question: 'Which material is commonly recyclable when clean and accepted by local systems?',
    options: ['Soiled tissue paper', 'Clean plastic PET water bottle', 'Cooked curry leftovers', 'Used bandage'],
    correctIndex: 1,
    explanation: 'Clear PET plastic bottles are thermoplastics that can be mechanically recycled into new plastic items.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q5',
    question: 'Why is waste segregation at source important for sustainable cities (SDG 11)?',
    options: [
      'It increases total landfill volume',
      'It prevents food waste from contaminating dry recyclables and enables resource recovery',
      'It makes garbage collection slower',
      'It requires more plastic bags'
    ],
    correctIndex: 1,
    explanation: 'Sorting waste at home prevents wet organic scraps from ruining clean recyclables and improves material recovery.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q6',
    question: 'Which waste category includes old charging cables and power adapters?',
    options: ['Wet Waste', 'Dry Waste', 'E-Waste', 'Hazardous Chemical'],
    correctIndex: 2,
    explanation: 'Charging cables and power adapters are electrical accessories categorized under E-Waste.',
    categoryHint: 'E-Waste'
  },
  {
    id: 'q7',
    question: 'Where should leftover cooked rice be disposed?',
    options: ['Dry Waste', 'Wet Waste', 'Recyclable Plastic', 'Hazardous'],
    correctIndex: 1,
    explanation: 'Cooked food scraps like rice are organic wet waste suitable for composting.',
    categoryHint: 'Wet'
  },
  {
    id: 'q8',
    question: 'How should sharp broken glass shards be safely prepared for disposal?',
    options: [
      'Thrown loosely in soft plastic trash bags',
      'Wrapped securely in thick newspaper/cardboard labeled "SHARP BROKEN GLASS"',
      'Flushed down household sinks',
      'Mixed directly into compost bins'
    ],
    correctIndex: 1,
    explanation: 'Wrapping sharp glass securely protects sanitation workers from severe injury during waste collection.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q9',
    question: 'Which item is considered Dry Waste rather than organic compost?',
    options: ['Apple core', 'Worn-out cotton rag', 'Potato peels', 'Fallen leaves'],
    correctIndex: 1,
    explanation: 'Worn cotton rags and dry textiles belong in Dry Waste collection.',
    categoryHint: 'Dry'
  },
  {
    id: 'q10',
    question: 'What is the correct way to handle an empty aluminum soda can?',
    options: [
      'Rinse out liquid, crush sideways, and place in Yellow (Recyclable) bin',
      'Throw into green organic compost bin',
      'Burn in open yard fire',
      'Fill with dirt and throw in river'
    ],
    correctIndex: 0,
    explanation: 'Aluminium is infinitely recyclable; rinsing and crushing saves storage space and recovers metal cleanly.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q11',
    question: 'Which of the following items is classified as Hazardous Waste?',
    options: ['Cardboard shipping box', 'Expired medicinal tablets', 'Glass pickle jar', 'Dry tree leaves'],
    correctIndex: 1,
    explanation: 'Expired pharmaceuticals contain active chemical compounds requiring controlled hazardous waste disposal.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q12',
    question: 'Why should greasy, oil-soaked cardboard pizza boxes NOT go into high-grade paper recycling?',
    options: [
      'Cardboard is waterproof',
      'Food grease contaminates paper pulp fibers during the water pulping process',
      'Pizza boxes are made of plastic',
      'Grease makes paper burn faster'
    ],
    correctIndex: 1,
    explanation: 'Oil and food grease bind to paper fibers and cannot be easily separated during recycling water pulping.',
    categoryHint: 'Dry'
  },
  {
    id: 'q13',
    question: 'Where should fluorescent tube lights and CFL bulbs be placed?',
    options: ['Wet Bin', 'Dry Bin', 'Hazardous Waste (Red Bin)', 'Organic Compost'],
    correctIndex: 2,
    explanation: 'Fluorescent tubes and CFLs contain mercury vapor, making them hazardous waste requiring careful handling.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q14',
    question: 'What should you do before discarding a plastic milk pouch?',
    options: [
      'Snip off a tiny loose corner that gets lost in nature',
      'Rinse milk residue, dry flat, and place in Dry/Recyclable bin',
      'Throw full of sour milk into paper bins',
      'Burn it indoors'
    ],
    correctIndex: 1,
    explanation: 'Rinsing milk pouches prevents foul odors and keeps recyclables clean for processing.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q15',
    question: 'Which waste stream is appropriate for fallen dry tree leaves?',
    options: ['E-Waste', 'Hazardous', 'Wet / Organic Waste (Green Bin)', 'Recyclable Plastic'],
    correctIndex: 2,
    explanation: 'Dry leaves are carbon-rich organic waste ideal for composting or garden mulch.',
    categoryHint: 'Wet'
  },
  {
    id: 'q16',
    question: 'Where should used sanitary napkins or baby diapers be disposed?',
    options: [
      'Flushed down flushing toilets',
      'Wrapped securely in paper and placed in Red / Sanitary bin',
      'Thrown loosely in blue paper recycling',
      'Composted with kitchen vegetables'
    ],
    correctIndex: 1,
    explanation: 'Sanitary pads and diapers are bio-contaminated waste requiring secure paper wrapping and hygienic disposal.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q17',
    question: 'Which item belongs to E-Waste collection?',
    options: ['Broken ceramic coffee mug', 'Old computer keyboard', 'Wooden pencil shavings', 'Glass jam jar'],
    correctIndex: 1,
    explanation: 'Keyboards contain internal wiring and circuit boards classified under E-Waste.',
    categoryHint: 'E-Waste'
  },
  {
    id: 'q18',
    question: 'What should be done to a plastic water bottle before putting it in a recycling bin?',
    options: [
      'Leave it full of water',
      'Empty liquids, crush flat, and replace cap tightly',
      'Cut into tiny pieces',
      'Fill with food scraps'
    ],
    correctIndex: 1,
    explanation: 'Emptying liquids and crushing bottles saves container volume and reduces transport emissions.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q19',
    question: 'Which category is correct for discarded tea leaves and coffee grounds?',
    options: ['Wet Waste (Green Bin)', 'Dry Paper', 'E-Waste', 'Hazardous'],
    correctIndex: 0,
    explanation: 'Tea leaves and coffee grounds are nitrogen-rich organic waste excellent for soil composting.',
    categoryHint: 'Wet'
  },
  {
    id: 'q20',
    question: 'What should you do before disposing of an old laptop or mobile phone?',
    options: [
      'Puncture the battery',
      'Perform a factory data reset and remove personal SIM/SD cards',
      'Throw in public park trash cans',
      'Soak in water'
    ],
    correctIndex: 1,
    explanation: 'Data privacy is essential; wiping personal device memory prevents identity theft before recycling.',
    categoryHint: 'E-Waste'
  },
  {
    id: 'q21',
    question: 'Where do eggshells belong?',
    options: ['Wet Waste (Green Bin)', 'Hazardous Chemical Bin', 'E-Waste Bin', 'Dry Plastic Bin'],
    correctIndex: 0,
    explanation: 'Eggshells are calcium-rich organic waste that decomposes naturally in compost pits.',
    categoryHint: 'Wet'
  },
  {
    id: 'q22',
    question: 'What material category is an old worn-out cotton t-shirt?',
    options: ['Wet Waste', 'Dry Waste (Textile)', 'Hazardous Chemical', 'E-Waste'],
    correctIndex: 1,
    explanation: 'Old garments and textiles belong in Dry Waste (or donation drives if still wearable).',
    categoryHint: 'Dry'
  },
  {
    id: 'q23',
    question: 'Which of these containers is typically made of recyclable glass?',
    options: ['Glass pickle jar', 'Polystrene styrofoam cup', 'Multi-layer chips packet', 'Used band-aid'],
    correctIndex: 0,
    explanation: 'Glass pickle jars are clear container glass that can be endlessly melted down into new glass jars.',
    categoryHint: 'Recyclable'
  },
  {
    id: 'q24',
    question: 'Why should open burning of dry plastic waste be strictly avoided?',
    options: [
      'It releases toxic dioxins and carcinogenic fumes into the atmosphere',
      'It makes plastic wet',
      'It turns plastic into organic soil',
      'It creates clean air'
    ],
    correctIndex: 0,
    explanation: 'Burning plastics releases toxic chemicals and dioxins harmful to human lungs and the ozone layer.',
    categoryHint: 'Hazardous'
  },
  {
    id: 'q25',
    question: 'What waste stream handles discarded pesticide or chemical bottles?',
    options: ['Organic Compost', 'Hazardous Chemical Waste (Red Bin)', 'Recyclable Paper', 'Dry Textile'],
    correctIndex: 1,
    explanation: 'Pesticide containers contain toxic active chemicals requiring controlled hazardous waste processing.',
    categoryHint: 'Hazardous'
  }
];

