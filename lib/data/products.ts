export interface Product {
  id: string;
  emoji: string;
  name: string;
  nameSw: string;
  monthlyCostKes: string;
  upfrontKes: string;
  lifespan: string;
  sustainability: 1 | 2 | 3 | 4 | 5;
  beginnerFriendly: 1 | 2 | 3 | 4 | 5;
  ageGroups: string;
  availability: string;
  environment: string;
  pros: string[];
  cons: string[];
  safety: string[];
  steps: string[];
}

export const products: Product[] = [
  {
    id: "disposable-pads",
    emoji: "🩹",
    name: "Disposable Pads",
    nameSw: "Pedi za Kutupwa",
    monthlyCostKes: "KES 100–300",
    upfrontKes: "None",
    lifespan: "Single use",
    sustainability: 1,
    beginnerFriendly: 5,
    ageGroups: "All ages — the most common first product",
    availability: "Everywhere: supermarkets, kiosks, chemists, schools (free in many public schools)",
    environment: "High waste — a pad can take 500+ years to break down; ~150 pads per person per year",
    pros: [
      "Easiest to learn — nothing to insert",
      "Available in nearly every shop in Kenya",
      "Free distribution in many public schools",
      "No washing or boiling needed",
    ],
    cons: [
      "Recurring monthly cost forever",
      "Creates plastic waste every cycle",
      "Can shift during sport",
      "Disposal is hard where bins are scarce",
    ],
    safety: [
      "Change every 4–6 hours to avoid irritation and odour",
      "Choose unscented — perfumed pads can irritate skin",
      "Wrap used pads and bin them; never flush",
    ],
    steps: [
      "Wash hands with soap.",
      "Remove the backing paper and press the sticky side onto the middle of your underwear; fold wings under.",
      "Change every 4–6 hours (more often on heavy days).",
      "Wrap the used pad in its wrapper or paper and put it in a bin.",
    ],
  },
  {
    id: "reusable-pads",
    emoji: "🌼",
    name: "Reusable Cloth Pads",
    nameSw: "Pedi za Kufuliwa",
    monthlyCostKes: "≈ KES 30 (spread over lifespan)",
    upfrontKes: "KES 500–1,500 for a set of 3–5",
    lifespan: "1–3 years per pad",
    sustainability: 4,
    beginnerFriendly: 4,
    ageGroups: "All ages; excellent for students once washing routine is set",
    availability: "Local makers, NGOs, markets and online; several Kenyan social enterprises produce them",
    environment: "One set replaces hundreds of disposables; needs water and soap for washing",
    pros: [
      "Huge cost saving within months",
      "Soft fabric, less irritation for many users",
      "Supports local Kenyan makers",
      "Dramatically less waste",
    ],
    cons: [
      "Needs water, soap and a private place to dry",
      "Must carry a wet-bag for used pads at school",
      "Higher upfront cost than one packet of disposables",
    ],
    safety: [
      "Wash with soap and dry FULLY in direct sun — sunlight kills germs",
      "Replace when fabric thins or stains stop washing out",
      "Store completely dry to prevent mould",
    ],
    steps: [
      "Snap the wings around your underwear (most use press studs).",
      "Change every 4–6 hours; fold used pad closed into a zip bag.",
      "Rinse in cold water first (removes blood best), then wash with soap.",
      "Dry in full sunlight; store dry.",
    ],
  },
  {
    id: "menstrual-cup",
    emoji: "🏆",
    name: "Menstrual Cup",
    nameSw: "Kikombe cha Hedhi",
    monthlyCostKes: "≈ KES 10 (spread over lifespan)",
    upfrontKes: "KES 800–3,000 once",
    lifespan: "Up to 10 years",
    sustainability: 5,
    beginnerFriendly: 2,
    ageGroups: "Teens can use them, but most start mid-teens+; small sizes exist",
    availability: "Chemists in towns, online shops, and NGO programmes (e.g. cup-distribution projects in schools)",
    environment: "Best-in-class: one cup can replace ~2,500 pads",
    pros: [
      "Cheapest per month by far over its life",
      "12-hour wear — full school day covered",
      "Can be worn for sport and swimming",
      "Almost zero waste for a decade",
    ],
    cons: [
      "Learning curve of 2–3 cycles is normal",
      "Needs clean water and privacy for emptying",
      "Higher upfront price",
      "Insertion is a barrier for some first-time users",
    ],
    safety: [
      "Boil 3–5 minutes before and after each cycle",
      "Wash hands before inserting or removing",
      "Empty at least every 12 hours",
      "Buy medical-grade silicone from a reputable seller",
    ],
    steps: [
      "Boil the cup, wash hands.",
      "Fold the cup (C-fold or punch-down), relax, and insert angled toward the tailbone.",
      "Let it open — rotate gently to seal.",
      "To remove: pinch the base to release suction, tip contents into a toilet/latrine, rinse and reinsert.",
    ],
  },
  {
    id: "tampons",
    emoji: "🧵",
    name: "Tampons",
    nameSw: "Tamponi",
    monthlyCostKes: "KES 250–500",
    upfrontKes: "None",
    lifespan: "Single use",
    sustainability: 1,
    beginnerFriendly: 3,
    ageGroups: "Any age after menarche; more common among older teens and adults",
    availability: "Supermarkets and chemists in urban areas; scarce in rural shops",
    environment: "Single-use waste, though smaller volume than pads",
    pros: [
      "Invisible under any clothing",
      "Good for sport and swimming",
      "Small and discreet to carry",
    ],
    cons: [
      "Recurring cost, higher than pads in Kenya",
      "Harder to find outside towns",
      "Must be changed on time — cannot 'set and forget'",
    ],
    safety: [
      "Change every 4–8 hours; never exceed 8 hours",
      "Use the lowest absorbency that works — this reduces the (rare) risk of toxic shock syndrome (TSS)",
      "Sudden high fever + rash + vomiting while using tampons = remove it and seek care immediately",
    ],
    steps: [
      "Wash hands; unwrap the tampon.",
      "Relax and insert at a slight upward-backward angle (applicator or finger) until comfortable.",
      "The string stays outside for removal.",
      "Change every 4–8 hours; wrap and bin the used tampon — never flush.",
    ],
  },
  {
    id: "period-underwear",
    emoji: "🩲",
    name: "Period Underwear",
    nameSw: "Chupi za Hedhi",
    monthlyCostKes: "≈ KES 80 (spread over lifespan)",
    upfrontKes: "KES 1,000–2,500 per pair (need 3+)",
    lifespan: "About 2 years per pair",
    sustainability: 4,
    beginnerFriendly: 5,
    ageGroups: "Brilliant for young teens and first periods — feels like normal underwear",
    availability: "Online shops and larger urban stores; growing but limited rural availability",
    environment: "Reusable; washing needs water; synthetic fabrics shed some microfibres",
    pros: [
      "Feels exactly like normal underwear — zero learning curve",
      "No shifting, no insertion, no visible product",
      "Great backup layer with cups or for irregular teen cycles",
    ],
    cons: [
      "Highest upfront cost for a full set",
      "Needs washing and drying time between wears",
      "Hard to change mid-day at school — best for light days or as backup",
    ],
    safety: [
      "Change at least every 8–12 hours depending on flow",
      "Rinse cold, wash with soap, dry fully",
      "Replace when absorbency noticeably drops",
    ],
    steps: [
      "Wear like normal underwear — the absorbent layer is built in.",
      "After wearing, rinse in cold water until it runs clear.",
      "Wash with mild soap; do not use fabric softener (it blocks absorbency).",
      "Air-dry fully before storing.",
    ],
  },
];

export interface QuizQuestion {
  q: string;
  options: { label: string; scores: Record<string, number> }[];
}

export const quiz: QuizQuestion[] = [
  {
    q: "How comfortable are you with inserted products?",
    options: [
      { label: "Not at all — external only please", scores: { "disposable-pads": 3, "reusable-pads": 3, "period-underwear": 3 } },
      { label: "Open to learning", scores: { "menstrual-cup": 2, "tampons": 2, "reusable-pads": 1 } },
      { label: "Totally comfortable", scores: { "menstrual-cup": 3, "tampons": 3 } },
    ],
  },
  {
    q: "What is your budget situation?",
    options: [
      { label: "I can spend a little every month", scores: { "disposable-pads": 3, "tampons": 2 } },
      { label: "I can invest once to save long-term", scores: { "menstrual-cup": 3, "reusable-pads": 2, "period-underwear": 2 } },
      { label: "Money is very tight", scores: { "reusable-pads": 3, "menstrual-cup": 2 } },
    ],
  },
  {
    q: "Do you have reliable access to clean water and privacy for washing?",
    options: [
      { label: "Yes, at home", scores: { "reusable-pads": 3, "menstrual-cup": 3, "period-underwear": 3 } },
      { label: "Sometimes / limited", scores: { "disposable-pads": 2, "menstrual-cup": 1 } },
      { label: "Rarely", scores: { "disposable-pads": 3, "tampons": 1 } },
    ],
  },
  {
    q: "How active are you (sports, long school days, travel)?",
    options: [
      { label: "Very active / sporty", scores: { "menstrual-cup": 3, "tampons": 2, "period-underwear": 1 } },
      { label: "Moderately active", scores: { "reusable-pads": 2, "disposable-pads": 2, "period-underwear": 2 } },
      { label: "Not very active", scores: { "disposable-pads": 2, "reusable-pads": 2, "period-underwear": 2 } },
    ],
  },
  {
    q: "How important is the environment in your choice?",
    options: [
      { label: "Very — I want near-zero waste", scores: { "menstrual-cup": 3, "reusable-pads": 2, "period-underwear": 2 } },
      { label: "Somewhat", scores: { "reusable-pads": 2, "period-underwear": 1, "menstrual-cup": 1 } },
      { label: "Convenience first", scores: { "disposable-pads": 2, "tampons": 2 } },
    ],
  },
];
