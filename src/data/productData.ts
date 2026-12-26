export interface IngredientDetail {
  id: string;
  name: string;
  amount: string;
  per100g: string;
  category: "Energy & Focus" | "Strength & Endurance" | "Pump & Blood Flow" | "Absorption" | "Electrolytes";
  role: string;
  kickInTime: string;
  benefit: string;
  scienceNote: string;
  meter: number; // 0-100 visual emphasis
}

export interface NutritionRow {
  nutrient: string;
  perServing: string;
  per100g: string;
  rda: string;
  highlight?: boolean;
}

export interface IntensityMetric {
  id: string;
  label: string;
  score: number; // out of 10
  tag: string;
  description: string;
  actives: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "Product" | "Usage" | "Authenticity" | "Ordering";
}

export const BRAND = {
  name: "BEAST AMP",
  tm: "™",
  subTitle: "Sports Nutrition",
  productName: "BEAST AMP™ Pre-Workout",
  flavor: "Blueberry Blast™",
  flavorSub: "Naturally & Artificially Flavoured",
  tagline: "ENERGY | FOCUS | POWER | ENDURANCE",
  description:
    "BEAST AMP™ is a high-performance pre-workout formula designed to fuel your workouts with explosive energy, laser focus, and long-lasting endurance.",
  netWeight: "300 g",
  servingSize: "10 g (1 Scoop)",
  servingsPerContainer: 30,
  categoryLabel: "Dietary Supplement",
  manufacturer: "NutrigenX",
  fssai: "22726669000406",
  phone: "7307809192",
  phoneInternational: "917307809192",
  domain: "beastamp.in",
  siteUrl: "https://beastamp.in",
  email: "care.beastampsupplements@gmail.com",
  instagram: "beastamp.official",
  instagramUrl: "https://instagram.com/beastamp.official",
  recommendedUse:
    "Mix 1 scoop (10 g) with 250–300 ml of cold water, 20–30 minutes before your workout.",
  warning:
    "Not for use by individuals under 18 years, pregnant or nursing women. Consult a healthcare professional before use if you have any medical condition.",
  storage:
    "Store in a cool, dry place away from direct sunlight. Keep out of reach of children.",
};

export const INTENSITY_METRICS: IntensityMetric[] = [
  {
    id: "energy",
    label: "Clean Energy",
    score: 8.5,
    tag: "200 mg Caffeine",
    description: "Crisp, dialed-in energy surge without harsh jittery spikes — great for morning or late-afternoon sessions.",
    actives: "Caffeine 200 mg + Vitamin B3 14 mg",
  },
  {
    id: "focus",
    label: "Sharper Focus",
    score: 9.0,
    tag: "Mind-Muscle Lock",
    description: "Supports sustained mental clarity and drive across heavy compound sets and high-intensity intervals.",
    actives: "Caffeine 200 mg + Niacin (100% RDA)",
  },
  {
    id: "pump",
    label: "Pump & Blood Flow",
    score: 8.0,
    tag: "Dual NO Matrix",
    description: "Combines L-Arginine and L-Citrulline Malate to support nitric oxide pathways and muscle nutrient delivery.",
    actives: "L-Arginine 2 g + L-Citrulline Malate 1 g",
  },
  {
    id: "endurance",
    label: "Power & Endurance",
    score: 9.5,
    tag: "3 g Beta-Alanine",
    description: "Built to buffer muscular fatigue and back explosive rep output from your first warm-up to final finisher.",
    actives: "Beta-Alanine 3 g + Creatine 2 g",
  },
];

export const INGREDIENTS: IngredientDetail[] = [
  {
    id: "beta-alanine",
    name: "Beta-Alanine",
    amount: "3 g",
    per100g: "30 g",
    category: "Strength & Endurance",
    role: "Fatigue Buffer & Rep Output",
    kickInTime: "15–25 min",
    benefit: "Supports intramuscular carnosine levels to help delay the burn during high-volume sets.",
    scienceNote:
      "The harmless skin-tingling sensation (paresthesia) some athletes feel is normal and confirms active absorption of beta-alanine.",
    meter: 95,
  },
  {
    id: "creatine",
    name: "Creatine Monohydrate",
    amount: "2 g",
    per100g: "20 g",
    category: "Strength & Endurance",
    role: "Explosive Power & ATP Fuel",
    kickInTime: "Daily Build-Up",
    benefit: "Supports short-burst strength, sprint output, and rapid ATP energy regeneration between heavy sets.",
    scienceNote:
      "The gold-standard ergogenic compound in sports nutrition — dosed at 2 g per scoop to complement your daily creatine intake.",
    meter: 82,
  },
  {
    id: "l-arginine",
    name: "L-Arginine",
    amount: "2 g",
    per100g: "20 g",
    category: "Pump & Blood Flow",
    role: "Nitric Oxide Precursor",
    kickInTime: "20–30 min",
    benefit: "Supports vasodilation and smooth blood flow to working muscle tissue during resistance training.",
    scienceNote:
      "Paired alongside L-Citrulline Malate for a dual-pathway nitric oxide and nutrient-transport blend.",
    meter: 80,
  },
  {
    id: "citrulline-malate",
    name: "L-Citrulline Malate",
    amount: "1 g",
    per100g: "10 g",
    category: "Pump & Blood Flow",
    role: "Sustained Pump & Recovery",
    kickInTime: "20–35 min",
    benefit: "Converts to L-Arginine in the body to sustain nitric oxide support and reduce perceived soreness.",
    scienceNote:
      "Shown from the verified flat packaging nutrition panel (1 g per 10 g serving / 10 g per 100 g).",
    meter: 72,
  },
  {
    id: "caffeine",
    name: "Caffeine",
    amount: "200 mg",
    per100g: "2 g",
    category: "Energy & Focus",
    role: "Alertness & Training Drive",
    kickInTime: "20–30 min",
    benefit: "Delivers sharp focus, faster reaction time, and reduced perceived exertion — roughly equal to 2 strong espressos.",
    scienceNote:
      "Balanced at a clean 200 mg sweet spot: strong enough for intense PR days without crossing into reckless mega-stim territory.",
    meter: 88,
  },
  {
    id: "vitamin-b3",
    name: "Vitamin B3 (Niacin)",
    amount: "14 mg",
    per100g: "140 mg",
    category: "Energy & Focus",
    role: "Cellular Energy Metabolism",
    kickInTime: "20–30 min",
    benefit: "Delivers 100% of your daily RDA to support normal energy-yielding metabolism and nervous system function.",
    scienceNote:
      "Works synergistically with caffeine to keep your session crisp and dialed in from start to finish.",
    meter: 100,
  },
  {
    id: "piperine",
    name: "Piperine",
    amount: "5 mg",
    per100g: "50 mg*",
    category: "Absorption",
    role: "Bioavailability Enhancer",
    kickInTime: "Rapid",
    benefit: "Standardized black pepper extract included to support efficient nutrient absorption across the formula.",
    scienceNote:
      "Small precision micro-dose so you get maximum value from every single 10 g scoop.",
    meter: 65,
  },
  {
    id: "sodium",
    name: "Sodium",
    amount: "100 mg",
    per100g: "1 g",
    category: "Electrolytes",
    role: "Hydration & Muscle Contraction",
    kickInTime: "Immediate",
    benefit: "Supports fluid balance, nerve firing, and fuller hydration during sweaty training sessions (5% RDA).",
    scienceNote:
      "Paired with potassium to keep cramping at bay when training volume ramps up.",
    meter: 70,
  },
  {
    id: "potassium",
    name: "Potassium",
    amount: "75 mg",
    per100g: "750 mg",
    category: "Electrolytes",
    role: "Electrolyte Balance",
    kickInTime: "Immediate",
    benefit: "Works alongside sodium to support steady muscle contraction and intra-workout hydration (2.14% RDA).",
    scienceNote:
      "Zero added sugar, zero cholesterol — pure functional hydration support.",
    meter: 60,
  },
];

export const NUTRITION_FACTS: NutritionRow[] = [
  { nutrient: "Energy (kcal)", perServing: "4.84", per100g: "48.4", rda: "0.24*" },
  { nutrient: "Protein", perServing: "0.01 g", per100g: "0.1 g", rda: "0.01**" },
  { nutrient: "Carbohydrate", perServing: "1.20 g", per100g: "12 g", rda: "**" },
  { nutrient: "Added Sugar", perServing: "0 mg", per100g: "0 mg", rda: "0", highlight: true },
  { nutrient: "Total Sugar", perServing: "0.02 g", per100g: "0.2 g", rda: "**" },
  { nutrient: "Fat", perServing: "0.06 g", per100g: "0.6 g", rda: "0.09" },
  { nutrient: "Saturated Fat", perServing: "0.03 g*", per100g: "0.3 g", rda: "0.15" },
  { nutrient: "Cholesterol", perServing: "0 mg", per100g: "0 mg", rda: "0" },
  { nutrient: "Sodium", perServing: "100 mg", per100g: "1 g", rda: "5" },
  { nutrient: "Potassium", perServing: "75 mg", per100g: "750 mg", rda: "2.14" },
  { nutrient: "Beta Alanine", perServing: "3 g", per100g: "30 g", rda: "**", highlight: true },
  { nutrient: "Piperine", perServing: "5 mg", per100g: "50 mg*", rda: "**" },
  { nutrient: "L-Arginine", perServing: "2 g", per100g: "20 g", rda: "**", highlight: true },
  { nutrient: "L-Citrulline Malate", perServing: "1 g", per100g: "10 g", rda: "**", highlight: true },
  { nutrient: "Caffeine", perServing: "200 mg", per100g: "2 g", rda: "**", highlight: true },
  { nutrient: "Creatine Monohydrate", perServing: "2 g", per100g: "20 g", rda: "**", highlight: true },
  { nutrient: "Vitamin B3", perServing: "14 mg", per100g: "140 mg", rda: "100", highlight: true },
];

export const USAGE_STEPS = [
  {
    step: "01",
    title: "Measure 1 Level Scoop",
    subtitle: "10 g Precision Dose",
    desc: "Use the included scoop for a single 10 g serving. First-time users sensitive to caffeine can start with half a scoop to assess tolerance.",
  },
  {
    step: "02",
    title: "Shake With Cold Water",
    subtitle: "250–300 ml Chilled",
    desc: "Pour into 250–300 ml of cold water and shake vigorously for 15–20 seconds until fully dissolved. Enjoy the crisp Blueberry Blast™ flavor.",
  },
  {
    step: "03",
    title: "Train 20–30 Min Later",
    subtitle: "Peak Performance Window",
    desc: "Consume 20–30 minutes before stepping on the gym floor so caffeine, beta-alanine, and nitric oxide precursors peak right when you lift.",
  },
];

export const UPCOMING_FLAVORS = [
  {
    name: "Blueberry Blast™",
    status: "Launch Edition",
    available: true,
    accent: "from-blue-600 to-sky-400",
    notes: "Crisp wild blueberry • Icy smooth finish • Zero chalkiness",
  },
  {
    name: "Electric Lime Rush",
    status: "Coming Soon",
    available: false,
    accent: "from-lime-500 to-emerald-400",
    notes: "Vote on our launch waitlist to unlock Drop #2 first.",
  },
  {
    name: "Crimson Berry Surge",
    status: "Coming Soon",
    available: false,
    accent: "from-rose-600 to-red-400",
    notes: "In flavor lab testing — tart, refreshing, zero added sugar.",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Product",
    question: "What makes BEAST AMP™ different from proprietary-blend pre-workouts?",
    answer:
      "Every single active ingredient and gram dosage is printed transparently on our Nutrition Facts panel. You know you are getting 3 g Beta-Alanine, 2 g Creatine Monohydrate, 2 g L-Arginine, 1 g L-Citrulline Malate, 200 mg Caffeine, 14 mg Vitamin B3 (100% RDA), and 5 mg Piperine — with zero added sugar and zero hidden blends.",
  },
  {
    category: "Usage",
    question: "Why do I feel a tingling sensation after drinking BEAST AMP™?",
    answer:
      "That harmless tingle (called paresthesia) comes from the 3 g clinical dose of Beta-Alanine. It is completely normal, temporary, and fades as you start moving through your warm-up sets.",
  },
  {
    category: "Usage",
    question: "When should I take it, and how much water should I use?",
    answer:
      "Mix 1 scoop (10 g) in 250–300 ml of cold water and drink it 20–30 minutes before your workout. If you train late in the evening or are sensitive to caffeine, consider taking half a scoop or using it at least 5–6 hours before sleep.",
  },
  {
    category: "Product",
    question: "Who is BEAST AMP™ safe for?",
    answer:
      "BEAST AMP™ is formulated for healthy adults aged 18 and above. It is not for use by individuals under 18 years, pregnant or nursing women. Always consult a healthcare professional before use if you have any medical condition or take medication.",
  },
  {
    category: "Authenticity",
    question: "How will the QR 'Verify My Product' check work?",
    answer:
      "We are rolling out serialized anti-counterfeit QR seals on retail boxes. Scanning the QR code on your box will open our mobile-first verification page to confirm authentic NutrigenX manufacturing, batch/expiry details, and flag duplicate scans instantly. You can preview the interactive verification experience on our Verify Product page right now.",
  },
  {
    category: "Ordering",
    question: "When can I buy BEAST AMP™ directly on this website?",
    answer:
      "This launch edition website is currently promotional while we finalize Batch 001 fulfillment and online checkout. Join our Launch Waitlist or message us directly on WhatsApp (+91 7307809192) for early-access launch pricing, retail availability, or gym/distributor partnerships.",
  },
];
