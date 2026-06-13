const MARKET = {
  city: "Aventura",
  state: "FL",
  zip: "33180",
  radius: 22,
  label: "Aventura to Miami Beach",
};

const BRANDS = ["Toyota", "Honda", "BMW", "Mercedes-Benz", "Hyundai", "Kia", "Lexus", "Tesla", "Volvo", "Mazda", "Audi", "Jeep", "Genesis", "Nissan"];
const TYPES = ["SUV", "Sedan", "EV", "Luxury", "Hybrid"];
const MARKET_FACTORS = {
  EV: 0.0132,
  Hybrid: 0.0135,
  Luxury: 0.0145,
  SUV: 0.0138,
  Sedan: 0.0134,
};

const DEALS = [
  {
    id: "toy-rav4-xle-2026",
    brand: "Toyota",
    model: "RAV4 XLE",
    year: 2026,
    type: "SUV",
    monthly: 389,
    down: 2499,
    term: 36,
    miles: 12000,
    msrp: 34980,
    salePrice: 31940,
    incentive: 2250,
    dueAtSigning: 3488,
    residual: 63,
    moneyFactor: 0.00141,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#12DB33",
    score: 93,
    tag: "Strong Snipe",
    note: "High residual, useful discount, and low effective monthly for an Aventura SUV shopper.",
  },
  {
    id: "hyu-ioniq5-sel-2026",
    brand: "Hyundai",
    model: "IONIQ 5 SEL",
    year: 2026,
    type: "EV",
    monthly: 319,
    down: 3999,
    term: 24,
    miles: 12000,
    msrp: 47820,
    salePrice: 41480,
    incentive: 9500,
    dueAtSigning: 4932,
    residual: 66,
    moneyFactor: 0.0018,
    dealer: "Lehman Hyundai Miami Gardens",
    distance: 8.1,
    color: "#2167FF",
    score: 91,
    tag: "EV Rebate Play",
    note: "Aggressive EV lease cash creates a low payment despite a higher MSRP.",
  },
  {
    id: "kia-telluride-ex-2026",
    brand: "Kia",
    model: "Telluride EX",
    year: 2026,
    type: "SUV",
    monthly: 519,
    down: 2999,
    term: 36,
    miles: 12000,
    msrp: 45215,
    salePrice: 42190,
    incentive: 1850,
    dueAtSigning: 4110,
    residual: 61,
    moneyFactor: 0.00155,
    dealer: "Aventura Kia",
    distance: 2.4,
    color: "#111111",
    score: 86,
    tag: "Family Value",
    note: "Rare nearby inventory with solid MSRP discount and practical three-row value.",
  },
  {
    id: "bmw-i4-edrive40-2026",
    brand: "BMW",
    model: "i4 eDrive40",
    year: 2026,
    type: "EV",
    monthly: 559,
    down: 4500,
    term: 36,
    miles: 10000,
    msrp: 58950,
    salePrice: 53240,
    incentive: 7500,
    dueAtSigning: 5840,
    residual: 58,
    moneyFactor: 0.00195,
    dealer: "Braman BMW Miami",
    distance: 13.6,
    color: "#8B5CF6",
    score: 84,
    tag: "Luxury EV",
    note: "Best for drivers prioritizing premium EV feel over lowest effective cost.",
  },
  {
    id: "hon-accord-hybrid-sport-2026",
    brand: "Honda",
    model: "Accord Hybrid Sport",
    year: 2026,
    type: "Hybrid",
    monthly: 365,
    down: 2999,
    term: 36,
    miles: 12000,
    msrp: 34240,
    salePrice: 31680,
    incentive: 1100,
    dueAtSigning: 3852,
    residual: 62,
    moneyFactor: 0.00132,
    dealer: "Honda of Hollywood",
    distance: 7.8,
    color: "#00C853",
    score: 88,
    tag: "Low Risk",
    note: "Excellent cost predictability with strong fuel economy and Honda residual support.",
  },
  {
    id: "lex-rx350-premium-2026",
    brand: "Lexus",
    model: "RX 350 Premium",
    year: 2026,
    type: "Luxury",
    monthly: 629,
    down: 3999,
    term: 36,
    miles: 12000,
    msrp: 53410,
    salePrice: 49650,
    incentive: 2250,
    dueAtSigning: 5190,
    residual: 60,
    moneyFactor: 0.0017,
    dealer: "Lexus of North Miami",
    distance: 5.5,
    color: "#FFB000",
    score: 81,
    tag: "Premium Pick",
    note: "A strong luxury crossover lease when comfort, resale, and proximity matter.",
  },
  {
    id: "tes-model3-rwd-2026",
    brand: "Tesla",
    model: "Model 3 RWD",
    year: 2026,
    type: "EV",
    monthly: 429,
    down: 2999,
    term: 36,
    miles: 10000,
    msrp: 42130,
    salePrice: 42130,
    incentive: 3500,
    dueAtSigning: 4180,
    residual: 57,
    moneyFactor: 0.00205,
    dealer: "Tesla North Miami Beach",
    distance: 3.7,
    color: "#FF4D4D",
    score: 78,
    tag: "Simple EV",
    note: "Transparent pricing and nearby pickup, but less negotiable than dealer leases.",
  },
  {
    id: "mer-glc300-2026",
    brand: "Mercedes-Benz",
    model: "GLC 300",
    year: 2026,
    type: "Luxury",
    monthly: 699,
    down: 4999,
    term: 36,
    miles: 10000,
    msrp: 52180,
    salePrice: 48390,
    incentive: 1750,
    dueAtSigning: 6344,
    residual: 59,
    moneyFactor: 0.00188,
    dealer: "Mercedes-Benz of North Miami",
    distance: 4.1,
    color: "#222222",
    score: 74,
    tag: "Watchlist",
    note: "Good local availability, though due-at-signing keeps the effective monthly high.",
  },
  {
    id: "vol-xc60-b5-plus-2026",
    brand: "Volvo",
    model: "XC60 B5 Plus",
    year: 2026,
    type: "SUV",
    monthly: 539,
    down: 3499,
    term: 36,
    miles: 12000,
    msrp: 48980,
    salePrice: 44990,
    incentive: 3250,
    dueAtSigning: 4720,
    residual: 58,
    moneyFactor: 0.00162,
    dealer: "Volvo Cars North Miami",
    distance: 5.9,
    color: "#2167FF",
    score: 83,
    tag: "Quiet Winner",
    note: "Meaningful lease support and safety tech make this a balanced premium SUV deal.",
  },
  {
    id: "maz-cx50-preferred-2026",
    brand: "Mazda",
    model: "CX-50 Preferred",
    year: 2026,
    type: "SUV",
    monthly: 349,
    down: 2499,
    term: 36,
    miles: 12000,
    msrp: 33740,
    salePrice: 30980,
    incentive: 1500,
    dueAtSigning: 3392,
    residual: 62,
    moneyFactor: 0.00136,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#12DB33",
    score: 87,
    tag: "Beach Corridor",
    note: "Low effective cost and useful SUV packaging for shoppers willing to cross into Miami Beach.",
  },
  {
    id: "aud-q5-premium-2026",
    brand: "Audi",
    model: "Q5 Premium",
    year: 2026,
    type: "Luxury",
    monthly: 589,
    down: 3999,
    term: 36,
    miles: 10000,
    msrp: 51290,
    salePrice: 46620,
    incentive: 2750,
    dueAtSigning: 5280,
    residual: 57,
    moneyFactor: 0.00179,
    dealer: "Audi North Miami",
    distance: 8.8,
    color: "#111111",
    score: 82,
    tag: "Luxury Value",
    note: "Discount depth is stronger than usual for a premium compact SUV in the corridor.",
  },
  {
    id: "jee-grand-cherokee-limited-2026",
    brand: "Jeep",
    model: "Grand Cherokee Limited",
    year: 2026,
    type: "SUV",
    monthly: 479,
    down: 3999,
    term: 39,
    miles: 12000,
    msrp: 47210,
    salePrice: 41490,
    incentive: 4250,
    dueAtSigning: 5100,
    residual: 54,
    moneyFactor: 0.00158,
    dealer: "Aventura Chrysler Jeep",
    distance: 3.1,
    color: "#00C853",
    score: 85,
    tag: "Big Discount",
    note: "Large dealer discount helps offset a lower residual and longer 39-month structure.",
  },
  {
    id: "gen-gv70-25t-2026",
    brand: "Genesis",
    model: "GV70 2.5T",
    year: 2026,
    type: "Luxury",
    monthly: 579,
    down: 3499,
    term: 36,
    miles: 12000,
    msrp: 49185,
    salePrice: 45440,
    incentive: 2250,
    dueAtSigning: 4860,
    residual: 59,
    moneyFactor: 0.00166,
    dealer: "Genesis of North Miami",
    distance: 6.7,
    color: "#FFB000",
    score: 83,
    tag: "Premium Snipe",
    note: "Good equipment level and fair effective payment for a luxury SUV under 7 miles away.",
  },
  {
    id: "nis-ariya-engage-2026",
    brand: "Nissan",
    model: "Ariya Engage",
    year: 2026,
    type: "EV",
    monthly: 299,
    down: 3999,
    term: 24,
    miles: 10000,
    msrp: 43690,
    salePrice: 38680,
    incentive: 8500,
    dueAtSigning: 4890,
    residual: 65,
    moneyFactor: 0.00172,
    dealer: "Nissan of Miami Beach",
    distance: 18.4,
    color: "#2167FF",
    score: 90,
    tag: "Payment Snipe",
    note: "Very low advertised monthly, though the larger signing amount matters in true cost.",
  },
  {
    id: "hon-crv-hybrid-sport-l-2026",
    brand: "Honda",
    model: "CR-V Hybrid Sport-L",
    year: 2026,
    type: "Hybrid",
    monthly: 429,
    down: 2999,
    term: 36,
    miles: 12000,
    msrp: 39870,
    salePrice: 36940,
    incentive: 900,
    dueAtSigning: 4050,
    residual: 64,
    moneyFactor: 0.00139,
    dealer: "Brickell Honda",
    distance: 20.5,
    color: "#12DB33",
    score: 84,
    tag: "Hybrid SUV",
    note: "Worth including because the hybrid residual is strong and payment stays below target.",
  },
  {
    id: "toy-camry-se-2026",
    brand: "Toyota",
    model: "Camry SE",
    year: 2026,
    type: "Sedan",
    monthly: 339,
    down: 2499,
    term: 36,
    miles: 12000,
    msrp: 31480,
    salePrice: 29240,
    incentive: 1250,
    dueAtSigning: 3380,
    residual: 62,
    moneyFactor: 0.00138,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#12DB33",
    score: 72,
    tag: "Sedan Baseline",
    note: "A practical commuter lease with a fair effective payment, not a blowout but easy to live with.",
  },
  {
    id: "hon-civic-sport-2026",
    brand: "Honda",
    model: "Civic Sport Sedan",
    year: 2026,
    type: "Sedan",
    monthly: 309,
    down: 2999,
    term: 36,
    miles: 12000,
    msrp: 28390,
    salePrice: 26720,
    incentive: 800,
    dueAtSigning: 3820,
    residual: 63,
    moneyFactor: 0.00134,
    dealer: "Honda of Hollywood",
    distance: 7.8,
    color: "#00C853",
    score: 70,
    tag: "Commuter Fit",
    note: "Lower monthly payment with a higher signing amount; best for drivers prioritizing compact efficiency.",
  },
  {
    id: "toy-corolla-le-setf-2026",
    brand: "Toyota",
    model: "Corolla LE",
    year: 2026,
    type: "Sedan",
    monthly: 179,
    down: 3999,
    term: 36,
    miles: 10000,
    msrp: 23125,
    salePrice: 21590,
    incentive: 500,
    dueAtSigning: 4178,
    residual: 63,
    moneyFactor: 0.0013,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#12DB33",
    score: 78,
    tag: "Official Offer",
    note: "Southeast Toyota lists Corolla LE at $179/mo with $4,178 due; active through 06/30/2026 before taxes and fees.",
    source: "Toyota Southeast offers, expires 06/30/2026",
  },
  {
    id: "toy-camry-le-setf-2026",
    brand: "Toyota",
    model: "Camry LE",
    year: 2026,
    type: "Hybrid",
    monthly: 249,
    down: 3999,
    term: 36,
    miles: 10000,
    msrp: 29300,
    salePrice: 27480,
    incentive: 1000,
    dueAtSigning: 4248,
    residual: 62,
    moneyFactor: 0.00138,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#00C853",
    score: 82,
    tag: "Hybrid Ad",
    note: "Published Camry LE lease at $249/mo with $4,248 due; active through 06/30/2026 before local tax, title, and dealer fees.",
    source: "Toyota Southeast offers, expires 06/30/2026",
  },
  {
    id: "toy-crown-xle-setf-2026",
    brand: "Toyota",
    model: "Crown XLE",
    year: 2026,
    type: "Hybrid",
    monthly: 449,
    down: 3999,
    term: 36,
    miles: 10000,
    msrp: 41440,
    salePrice: 38990,
    incentive: 1000,
    dueAtSigning: 4448,
    residual: 60,
    moneyFactor: 0.00162,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#FFB000",
    score: 74,
    tag: "Comfort Hybrid",
    note: "Crown XLE appears on the Southeast Toyota lease board at $449/mo with $4,448 due, expiring 06/30/2026.",
    source: "Toyota Southeast offers, expires 06/30/2026",
  },
  {
    id: "toy-grand-highlander-hybrid-xle-setf-2026",
    brand: "Toyota",
    model: "Grand Highlander Hybrid XLE",
    year: 2026,
    type: "Hybrid",
    monthly: 499,
    down: 3999,
    term: 36,
    miles: 10000,
    msrp: 48640,
    salePrice: 45680,
    incentive: 1500,
    dueAtSigning: 4498,
    residual: 62,
    moneyFactor: 0.00158,
    dealer: "Toyota of North Miami",
    distance: 6.2,
    color: "#2167FF",
    score: 80,
    tag: "Three-row Hybrid",
    note: "Published Grand Highlander Hybrid XLE lease runs $499/mo with $4,498 due through 06/30/2026, before local fees.",
    source: "Toyota Southeast offers, expires 06/30/2026",
  },
  {
    id: "maz-cx30-25s-2026",
    brand: "Mazda",
    model: "CX-30 2.5 S",
    year: 2026,
    type: "SUV",
    monthly: 298,
    down: 3701,
    term: 36,
    miles: 10000,
    msrp: 27870,
    salePrice: 24419,
    incentive: 0,
    dueAtSigning: 3999,
    residual: 61,
    moneyFactor: 0.00144,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#12DB33",
    score: 68,
    tag: "Mazda Lease",
    note: "Mazda lists CX-30 2.5 S at $298/mo with $3,999 due, 10k miles/year, active through 06/30/2026.",
    source: "Mazda USA offers, expires 06/30/2026",
  },
  {
    id: "maz-cx50-25s-select-2026",
    brand: "Mazda",
    model: "CX-50 2.5 S Select",
    year: 2026,
    type: "SUV",
    monthly: 299,
    down: 3700,
    term: 36,
    miles: 10000,
    msrp: 31395,
    salePrice: 27945,
    incentive: 0,
    dueAtSigning: 3999,
    residual: 62,
    moneyFactor: 0.0014,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#2167FF",
    score: 73,
    tag: "Low MSRP SUV",
    note: "Mazda advertises CX-50 2.5 S Select at $299/mo with $3,999 due and 10k miles/year through 06/30/2026.",
    source: "Mazda USA offers, expires 06/30/2026",
  },
  {
    id: "maz-cx5-25s-select-2026",
    brand: "Mazda",
    model: "CX-5 2.5 S Select",
    year: 2026,
    type: "SUV",
    monthly: 365,
    down: 3634,
    term: 36,
    miles: 10000,
    msrp: 33485,
    salePrice: 30101,
    incentive: 500,
    dueAtSigning: 3999,
    residual: 63,
    moneyFactor: 0.00145,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#111111",
    score: 69,
    tag: "Conquest Angle",
    note: "CX-5 shoppers may combine the lease path with a $500 conquest reward where eligible; offer expires 06/30/2026.",
    source: "Mazda USA offers, expires 06/30/2026",
  },
  {
    id: "maz-cx50-hybrid-preferred-2026",
    brand: "Mazda",
    model: "CX-50 Hybrid Preferred",
    year: 2026,
    type: "Hybrid",
    monthly: 379,
    down: 3620,
    term: 36,
    miles: 10000,
    msrp: 36245,
    salePrice: 32875,
    incentive: 0,
    dueAtSigning: 3999,
    residual: 62,
    moneyFactor: 0.00148,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#00C853",
    score: 71,
    tag: "Hybrid Add",
    note: "CX-50 Hybrid adds a current Mazda hybrid option with published June incentives and 10k miles/year lease structure.",
    source: "Mazda USA offers, expires 06/30/2026",
  },
  {
    id: "maz-cx70-phev-sc-2026",
    brand: "Mazda",
    model: "CX-70 PHEV SC",
    year: 2026,
    type: "Hybrid",
    monthly: 400,
    down: 3599,
    term: 36,
    miles: 10000,
    msrp: 45980,
    salePrice: 42271,
    incentive: 360,
    dueAtSigning: 3999,
    residual: 61,
    moneyFactor: 0.00146,
    dealer: "Ocean Mazda Miami Beach",
    distance: 16.9,
    color: "#8B5CF6",
    score: 79,
    tag: "PHEV Support",
    note: "Mazda lists CX-70 PHEV SC at $400/mo with $3,999 due and $360 lease support through 06/30/2026.",
    source: "Mazda USA offers, expires 06/30/2026",
  },
];

const DEFAULT_PREFS = {
  zip: MARKET.zip,
  radius: MARKET.radius,
  budget: 650,
  payment: 525,
  brands: ["Toyota", "Hyundai", "Honda", "Kia"],
  types: ["SUV", "EV", "Hybrid"],
  mileage: "12,000",
  term: "36",
  down: "$2,500",
};

const SEEDED_PROFILE_IDS = ["suv-family", "sedan-commuter", "ev-rebate", "luxury-watch"];

const state = {
  tab: "discover",
  prefs: load("leasesnipe:prefs", DEFAULT_PREFS),
  profiles: load("leasesnipe:profiles", []),
  activeProfileId: load("leasesnipe:activeProfileId", ""),
  saved: load("leasesnipe:saved", []),
  compare: load("leasesnipe:compare", []),
  search: "",
  brand: "All",
  type: "All",
  maxPayment: 650,
  minScore: 40,
};

if (Number(state.prefs.radius) < MARKET.radius) {
  state.prefs.radius = MARKET.radius;
  save("leasesnipe:prefs", state.prefs);
}

state.profiles = Array.isArray(state.profiles) ? state.profiles.filter((profile) => !SEEDED_PROFILE_IDS.includes(profile.id)) : [];

if (!state.profiles.some((profile) => profile.id === state.activeProfileId)) {
  state.activeProfileId = state.profiles[0]?.id || "";
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function pluralize(value, unit) {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

function contractDuration(term) {
  const months = Number(term);
  if (!months) return `${term} months`;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (!years) return pluralize(months, "month");
  if (!remainingMonths) return `${pluralize(years, "year")} (${months} months)`;
  return `${pluralize(years, "year")}, ${pluralize(remainingMonths, "month")} (${months} months)`;
}

function effectiveMonthly(deal) {
  return Math.round(deal.monthly + deal.dueAtSigning / deal.term);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function marketBenchmark(deal) {
  return Math.round(deal.msrp * (MARKET_FACTORS[deal.type] || 0.0138));
}

function leaseValueBreakdown(deal) {
  const effective = deal.monthly + deal.dueAtSigning / deal.term;
  const benchmark = marketBenchmark(deal);
  const valueDelta = (benchmark - effective) / benchmark;
  const supportRate = (deal.msrp - deal.salePrice + deal.incentive) / deal.msrp;
  const dueRate = deal.dueAtSigning / deal.msrp;
  const value = clamp(35 + valueDelta * 95, 8, 60);
  const support = clamp((supportRate - 0.06) * 80, 0, 12);
  const duePenalty = clamp((dueRate - 0.075) * 80, 0, 10);
  const residual = clamp((deal.residual - 56) * 1.15, -5, 9);
  const term = deal.term === 36 ? 3 : deal.term === 24 ? 2 : deal.term === 39 ? 0 : -2;
  const mileage = deal.miles >= 12000 ? 3 : deal.miles === 10000 ? 1 : 0;
  const distance = deal.distance <= 8 ? 3 : deal.distance <= 15 ? 1 : 0;
  const raw = value + support + residual + term + mileage + distance - duePenalty;

  return {
    base: Math.round(clamp(raw, 20, 95)),
    effective: Math.round(effective),
    benchmark,
    valueDelta,
    components: [
      { label: "Payment vs market", value: Math.round(value), note: `${Math.round(valueDelta * 100)}% vs benchmark` },
      { label: "Discount + incentives", value: Math.round(support), note: `${Math.round(supportRate * 100)}% total support` },
      { label: "Residual strength", value: Math.round(residual), note: `${deal.residual}% residual` },
      { label: "Term quality", value: term, note: `${deal.term} months` },
      { label: "Mileage allowance", value: mileage, note: `${deal.miles.toLocaleString()} miles` },
      { label: "Dealer proximity", value: distance, note: `${deal.distance} miles away` },
      { label: "Due-at-signing penalty", value: -Math.round(duePenalty), note: `${money(deal.dueAtSigning)} due` },
    ],
  };
}

function matchBoost(deal) {
  let boost = 0;
  if (state.prefs.brands.includes(deal.brand)) boost += 1;
  if (state.prefs.types.includes(deal.type)) boost += 1;
  if (deal.monthly <= Number(state.prefs.payment)) boost += 2;
  if (deal.distance <= Number(state.prefs.radius)) boost += 1;
  return boost;
}

function scoreBreakdown(deal) {
  const boosts = [
    { label: "Preferred brand", value: state.prefs.brands.includes(deal.brand) ? 1 : 0 },
    { label: "Preferred vehicle type", value: state.prefs.types.includes(deal.type) ? 1 : 0 },
    { label: "Under target payment", value: deal.monthly <= Number(state.prefs.payment) ? 2 : 0 },
    { label: "Inside preferred radius", value: deal.distance <= Number(state.prefs.radius) ? 1 : 0 },
  ];
  const personalization = boosts.reduce((sum, item) => sum + item.value, 0);
  const leaseValue = leaseValueBreakdown(deal);
  return {
    ...leaseValue,
    personalization,
    display: snipeScore(deal),
    boosts,
  };
}

function snipeScore(deal) {
  return Math.min(100, leaseValueBreakdown(deal).base + matchBoost(deal));
}

function rankedDeals() {
  return [...DEALS].sort((a, b) => snipeScore(b) - snipeScore(a));
}

function activeProfile() {
  return state.profiles.find((profile) => profile.id === state.activeProfileId) || null;
}

function currentProfileSnapshot(name = activeProfile()?.name || "Custom Search") {
  return {
    name,
    prefs: {
      zip: state.prefs.zip,
      radius: state.prefs.radius,
      budget: state.prefs.budget,
      payment: state.prefs.payment,
      brands: [...state.prefs.brands],
      types: [...state.prefs.types],
      mileage: state.prefs.mileage,
      term: state.prefs.term,
      down: state.prefs.down,
    },
    filters: {
      brand: state.brand,
      type: state.type,
      maxPayment: state.maxPayment,
      minScore: state.minScore,
    },
  };
}

function persistProfiles() {
  save("leasesnipe:profiles", state.profiles);
  if (state.activeProfileId) {
    save("leasesnipe:activeProfileId", state.activeProfileId);
  } else {
    localStorage.removeItem("leasesnipe:activeProfileId");
  }
}

function syncFilterControls() {
  const searchInput = document.querySelector("#searchInput");
  const paymentFilter = document.querySelector("#paymentFilter");
  const scoreFilter = document.querySelector("#scoreFilter");
  const preset = document.querySelector("#profilePreset");
  if (searchInput) searchInput.value = state.search;
  if (paymentFilter) paymentFilter.value = state.maxPayment;
  if (scoreFilter) scoreFilter.value = state.minScore;
  if (preset) preset.value = state.activeProfileId;
}

function suggestedProfileName() {
  if (state.type !== "All") return `${state.type} Search`;
  if (state.brand !== "All") return `${state.brand} Search`;
  return "Weekend Search";
}

function applyProfile(profileId, shouldToast = true) {
  const profile = state.profiles.find((item) => item.id === profileId);
  if (!profile) return;
  state.activeProfileId = profile.id;
  state.prefs = {
    ...state.prefs,
    ...profile.prefs,
    brands: [...profile.prefs.brands],
    types: [...profile.prefs.types],
  };
  state.brand = profile.filters.brand;
  state.type = profile.filters.type;
  state.maxPayment = profile.filters.maxPayment;
  state.minScore = profile.filters.minScore;
  save("leasesnipe:prefs", state.prefs);
  persistProfiles();
  syncFilterControls();
  if (shouldToast) toast(`${profile.name} profile loaded`);
}

function saveActiveProfile() {
  const profile = activeProfile();
  if (!profile) {
    createProfileFromCurrent();
    return;
  }
  const snapshot = currentProfileSnapshot(profile.name);
  state.profiles = state.profiles.map((item) => (item.id === profile.id ? { id: item.id, ...snapshot } : item));
  persistProfiles();
  toast(`${profile.name} saved`);
  render();
}

function createProfileFromCurrent() {
  const input = document.querySelector("#profileNameInput");
  input.value = suggestedProfileName();
  document.querySelector("#profileModal").showModal();
  requestAnimationFrame(() => input.select());
}

function addProfileFromModal() {
  const name = document.querySelector("#profileNameInput").value;
  if (!name || !name.trim()) {
    toast("Name the profile first");
    return;
  }
  const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "profile"}-${Date.now()}`;
  const profile = { id, ...currentProfileSnapshot(name.trim()) };
  state.profiles = [...state.profiles, profile];
  state.activeProfileId = id;
  persistProfiles();
  document.querySelector("#profileModal").close();
  toast(`${profile.name} created`);
  render();
}

function roundedToStep(value, min, max, step) {
  const clamped = clamp(Number(value) || min, min, max);
  return Math.round((clamped - min) / step) * step + min;
}

function editSliderValue({ labelId, inputId, min, max, step, prefix = "", onCommit }) {
  const label = document.querySelector(labelId);
  const currentValue = Number(document.querySelector(inputId).value);
  const editor = document.createElement("input");
  editor.className = "slider-number-input";
  editor.type = "number";
  editor.min = String(min);
  editor.max = String(max);
  editor.step = String(step);
  editor.value = String(currentValue);
  label.replaceChildren(editor);
  editor.focus();
  editor.select();

  const commit = () => {
    const value = roundedToStep(editor.value, min, max, step);
    onCommit(value);
    document.querySelector(inputId).value = String(value);
    label.textContent = `${prefix}${value}`;
    renderSearch();
  };

  editor.addEventListener("blur", commit, { once: true });
  editor.addEventListener("keydown", (event) => {
    if (event.key === "Enter") editor.blur();
    if (event.key === "Escape") renderSearch();
  });
}

function vehicleArt(deal) {
  const body = deal.color;
  const window = deal.color === "#111111" || deal.color === "#222222" ? "#EFFFF2" : "#111111";
  return `
    <svg viewBox="0 0 360 170" role="img" aria-label="${deal.year} ${deal.brand} ${deal.model}">
      <defs>
        <linearGradient id="shine-${deal.id}" x1="0" x2="1">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".7"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity=".1"/>
        </linearGradient>
      </defs>
      <path d="M55 112c8-31 31-52 63-57l39-7c27-5 54 1 76 17l51 38c14 2 24 13 24 27v7H42v-5c0-10 5-18 13-20Z" fill="${body}"/>
      <path d="M127 62h38c12 0 24 4 33 12l31 28H92l16-25c4-9 10-15 19-15Z" fill="${window}" opacity=".9"/>
      <path d="M109 67h55v35H88l15-25c2-4 4-7 6-10ZM177 67h19c9 0 17 3 24 9l29 26h-72V67Z" fill="#ffffff" opacity=".52"/>
      <path d="M68 115h220c15 0 28 10 32 25H38c3-14 15-25 30-25Z" fill="url(#shine-${deal.id})"/>
      <circle cx="103" cy="137" r="23" fill="#111111"/>
      <circle cx="103" cy="137" r="10" fill="#ffffff"/>
      <circle cx="265" cy="137" r="23" fill="#111111"/>
      <circle cx="265" cy="137" r="10" fill="#ffffff"/>
      <rect x="42" y="126" width="278" height="14" rx="7" fill="#111111" opacity=".12"/>
    </svg>`;
}

function dealCard(deal) {
  const saved = state.saved.includes(deal.id);
  const compared = state.compare.includes(deal.id);
  const duration = contractDuration(deal.term);
  return `
    <article class="deal-card">
      <div class="deal-image">
        ${vehicleArt(deal)}
        <button class="score-badge" data-score="${deal.id}" type="button">${snipeScore(deal)} Snipe Score</button>
        <span class="distance-badge">${deal.distance} mi</span>
        <span class="tag-badge">${deal.tag}</span>
      </div>
      <div class="deal-body">
        <div class="deal-title-row">
          <div>
            <h3>${deal.year} ${deal.brand} ${deal.model}</h3>
            <p class="dealer-line">${deal.dealer}</p>
          </div>
          <div class="monthly">
            <strong>${money(deal.monthly)}</strong>
            <span>/mo</span>
          </div>
        </div>
        <div class="metric-grid">
          <div class="metric"><span>Effective</span><strong>${money(effectiveMonthly(deal))}/mo</strong></div>
          <div class="metric"><span>Due Signing</span><strong>${money(deal.dueAtSigning)}</strong></div>
          <div class="metric"><span>Contract</span><strong>${duration}</strong></div>
        </div>
        <div class="contract-strip"><strong>${duration}</strong><span>${deal.miles.toLocaleString()} miles per year</span></div>
        <p class="fine-print">${deal.note}</p>
        <div class="deal-actions">
          <button class="save-btn ${saved ? "active" : ""}" data-save="${deal.id}" type="button">${saved ? "Saved" : "Save Deal"}</button>
          <button class="compare-btn ${compared ? "active" : ""}" data-compare="${deal.id}" type="button">${compared ? "Comparing" : "Compare"}</button>
        </div>
      </div>
    </article>`;
}

function emptyState(title, body, action, tab) {
  return `
    <div class="empty-state">
      <strong>${title}</strong>
      <p>${body}</p>
      <button class="primary-action" data-tab-jump="${tab}" type="button">${action}</button>
    </div>`;
}

function renderStats() {
  const deals = rankedDeals();
  const best = deals[0];
  const lowestMonthly = deals.reduce((lowest, deal) => (deal.monthly < lowest.monthly ? deal : lowest), deals[0]);
  document.querySelector("#quickStats").innerHTML = `
    <div class="stat-card"><strong>${deals.length}</strong><span>Beta deals in corridor</span></div>
    <div class="stat-card"><strong>${money(lowestMonthly.monthly)}</strong><span>Best monthly spotted</span></div>
    <button class="stat-card stat-button" data-score="top" type="button"><strong>${snipeScore(best)}</strong><span>Tap for score math</span></button>
  `;
}

function renderDiscover() {
  const recommendations = rankedDeals().slice(0, 8);
  document.querySelector("#personalizedLine").textContent =
    `Tuned for ${MARKET.label}, ${state.prefs.radius} miles, target ${money(Number(state.prefs.payment))}/mo.`;
  document.querySelector("#discoverFeed").innerHTML = recommendations.map(dealCard).join("");
  renderStats();
}

function renderFilterPills() {
  const preset = document.querySelector("#profilePreset");
  const selectWrap = document.querySelector(".preset-select-wrap");
  if (state.profiles.length) {
    preset.disabled = false;
    preset.innerHTML = state.profiles
      .map((profile) => `<option value="${profile.id}" ${profile.id === state.activeProfileId ? "selected" : ""}>${profile.name}</option>`)
      .join("");
    selectWrap.classList.remove("empty");
  } else {
    preset.disabled = true;
    preset.innerHTML = `<option>No profile saved</option>`;
    selectWrap.classList.add("empty");
  }
  document.querySelector("#brandFilters").innerHTML = ["All", ...BRANDS]
    .map((brand) => `<button class="pill ${state.brand === brand ? "active" : ""}" data-brand="${brand}" type="button">${brand}</button>`)
    .join("");
  document.querySelector("#typeFilters").innerHTML = ["All", ...TYPES]
    .map((type) => `<button class="${state.type === type ? "active" : ""}" data-type="${type}" type="button">${type}</button>`)
    .join("");
}

function filteredDeals() {
  const query = state.search.trim().toLowerCase();
  return rankedDeals().filter((deal) => {
    const searchable = `${deal.brand} ${deal.model} ${deal.dealer} ${deal.type}`.toLowerCase();
    return (
      (!query || searchable.includes(query)) &&
      (state.brand === "All" || deal.brand === state.brand) &&
      (state.type === "All" || deal.type === state.type) &&
      deal.monthly <= state.maxPayment &&
      snipeScore(deal) >= state.minScore
    );
  });
}

function renderSearch() {
  renderFilterPills();
  syncFilterControls();
  const results = filteredDeals();
  document.querySelector("#paymentLabel").textContent = money(state.maxPayment);
  document.querySelector("#scoreLabel").textContent = String(state.minScore);
  document.querySelector("#resultsMeta").textContent =
    `${results.length} lease ${results.length === 1 ? "deal" : "deals"} matching ${MARKET.label} within ${MARKET.radius} miles`;
  document.querySelector("#searchResults").innerHTML =
    results.length ? results.map(dealCard).join("") : emptyState("No exact matches", "Try widening monthly payment or lowering the minimum snipe score.", "Reset Search", "search");
}

function renderScoreModal(deal) {
  const breakdown = scoreBreakdown(deal);
  const componentRows = breakdown.components
    .map(
      (item) => `
        <div class="score-line">
          <span><strong>${item.label}</strong><small>${item.note}</small></span>
          <b>${item.value > 0 ? `+${item.value}` : item.value}</b>
        </div>`
    )
    .join("");
  const boostRows = breakdown.boosts
    .map((item) => `<div class="score-line boost"><span>${item.label}</span><b>${item.value ? `+${item.value}` : "0"}</b></div>`)
    .join("");
  document.querySelector("#scoreModalBody").innerHTML = `
    <div class="score-hero">
      <span class="score-number">${breakdown.display}</span>
      <div>
        <p class="eyebrow">Snipe Score</p>
        <h2>${deal.brand} ${deal.model}</h2>
        <p>${deal.tag} near ${MARKET.label}</p>
      </div>
    </div>
    <div class="score-market">
      <div><span>Effective monthly</span><strong>${money(breakdown.effective)}</strong></div>
      <div><span>Market benchmark</span><strong>${money(breakdown.benchmark)}</strong></div>
    </div>
    <div class="score-lines">
      <div class="score-line major"><span>Base lease value</span><b>${breakdown.base}</b></div>
      ${componentRows}
      <div class="score-line major"><span>Preference boost</span><b>+${breakdown.personalization}</b></div>
      ${boostRows}
      <div class="score-line total"><span>Displayed score</span><b>${breakdown.display}/100</b></div>
    </div>
    <div class="formula-box">
      <strong>Formula</strong>
      <span>Market benchmark = MSRP x category factor. Current factors: EV 1.32%, Hybrid 1.35%, SUV 1.38%, Sedan 1.34%, Luxury 1.45%.</span>
      <span>Effective monthly = monthly + due at signing / term.</span>
      <span>Payment value = clamp(35 + ((benchmark - effective monthly) / benchmark x 95), 8, 60).</span>
      <span>Support = clamp((((MSRP - sale price + incentives) / MSRP) - 6%) x 80, 0, 12).</span>
      <span>Due penalty = clamp(((due at signing / MSRP) - 7.5%) x 80, 0, 10).</span>
      <span>Base = payment value + support + residual + term + mileage + distance - due penalty.</span>
      <span>Final = min(100, base + preference boost).</span>
    </div>
  `;
  document.querySelector("#scoreModal").showModal();
}

function renderSaved() {
  const deals = DEALS.filter((deal) => state.saved.includes(deal.id));
  document.querySelector("#savedDeals").innerHTML =
    deals.length ? deals.map(dealCard).join("") : emptyState("No saved deals yet", "Save your strongest lease opportunities and they will stay here.", "Discover Deals", "discover");
}

function renderCompare() {
  const picks = state.compare.map((id) => DEALS.find((deal) => deal.id === id)).filter(Boolean);
  const zone = document.querySelector("#compareZone");
  if (!picks.length) {
    zone.innerHTML = emptyState("Pick up to 3 deals", "Use Compare on any deal card to build a quick side-by-side lease decision.", "Search Deals", "search");
    return;
  }
  zone.innerHTML = `
    <div class="compare-grid">
      ${picks
        .map(
          (deal) => `
        <div class="compare-card">
          <h3>${deal.brand} ${deal.model}</h3>
          <span class="price">${money(deal.monthly)}</span>
          <div class="compare-line"><span>Score</span><strong>${snipeScore(deal)}</strong></div>
          <div class="compare-line"><span>Effective</span><strong>${money(effectiveMonthly(deal))}</strong></div>
          <div class="compare-line"><span>Due</span><strong>${money(deal.dueAtSigning)}</strong></div>
          <div class="compare-line"><span>Contract</span><strong>${contractDuration(deal.term)}</strong></div>
          <div class="compare-line"><span>Residual</span><strong>${deal.residual}%</strong></div>
          <div class="compare-line"><span>Distance</span><strong>${deal.distance} mi</strong></div>
          <button class="secondary-action full-width" data-compare="${deal.id}" type="button">Remove</button>
        </div>`
        )
        .join("")}
    </div>`;
}

function renderProfile() {
  const savedCount = state.saved.length;
  const top = rankedDeals()[0];
  document.querySelector("#profileSummary").textContent =
    `${state.prefs.radius} mile radius from ${state.prefs.zip}. Target ${money(Number(state.prefs.payment))}/mo, ${state.prefs.mileage} miles, ${state.prefs.term} months.`;
  document.querySelector("#profileInsights").innerHTML = `
    <div class="insight"><span class="insight-mark">${snipeScore(top)}</span><div><strong>Top match: ${top.brand} ${top.model}</strong><span>${money(top.monthly)}/mo at ${top.dealer}</span></div></div>
    <div class="insight"><span class="insight-mark">${savedCount}</span><div><strong>${savedCount === 1 ? "Saved deal" : "Saved deals"}</strong><span>Your shortlist is stored locally on this device.</span></div></div>
    <div class="insight"><span class="insight-mark">${state.prefs.types.length}</span><div><strong>Preferred body styles</strong><span>${state.prefs.types.join(", ")}</span></div></div>
  `;
  calculateLease();
}

function calculateLease() {
  const msrp = Number(document.querySelector("#calcMsrp").value) || 0;
  const sale = Number(document.querySelector("#calcSale").value) || 0;
  const down = Number(document.querySelector("#calcDown").value) || 0;
  const term = Number(document.querySelector("#calcTerm").value) || 36;
  const residual = msrp * 0.6;
  const depreciation = Math.max(sale - down - residual, 0) / term;
  const rent = (sale + residual) * 0.00165;
  const tax = (depreciation + rent) * 0.07;
  const payment = Math.round(depreciation + rent + tax);
  document.querySelector("#calcResult").innerHTML = `<span>Estimated payment</span><strong>${money(payment)}/mo</strong><small>Uses a simple 60% residual, .00165 money factor, and 7% tax estimate.</small>`;
}

function renderChoices() {
  document.querySelector("#brandChoices").innerHTML = BRANDS.map(
    (brand) => `<button class="pill ${state.prefs.brands.includes(brand) ? "active" : ""}" data-choice-brand="${brand}" type="button">${brand}</button>`
  ).join("");
  document.querySelector("#typeChoices").innerHTML = TYPES.map(
    (type) => `<button class="pill ${state.prefs.types.includes(type) ? "active" : ""}" data-choice-type="${type}" type="button">${type}</button>`
  ).join("");
}

function fillPreferenceForm() {
  document.querySelector("#prefZip").value = state.prefs.zip;
  document.querySelector("#prefRadius").value = state.prefs.radius;
  document.querySelector("#prefBudget").value = state.prefs.budget;
  document.querySelector("#prefPayment").value = state.prefs.payment;
  document.querySelector("#prefMileage").value = state.prefs.mileage;
  document.querySelector("#prefTerm").value = state.prefs.term;
  document.querySelector("#prefDown").value = state.prefs.down;
  renderChoices();
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".screen").forEach((screen) => screen.classList.toggle("active", screen.id === `screen-${tab}`));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove("show"), 1700);
}

function render() {
  renderDiscover();
  renderSearch();
  renderSaved();
  renderCompare();
  renderProfile();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.matches("[data-tab]")) setTab(target.dataset.tab);
  if (target.matches("[data-tab-jump]")) setTab(target.dataset.tabJump);

  if (target.matches("[data-score]")) {
    const deal = target.dataset.score === "top" ? rankedDeals()[0] : DEALS.find((item) => item.id === target.dataset.score);
    if (deal) renderScoreModal(deal);
  }

  if (target.matches("[data-save]")) {
    const id = target.dataset.save;
    state.saved = state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved, id];
    save("leasesnipe:saved", state.saved);
    toast(state.saved.includes(id) ? "Deal saved to your shortlist" : "Deal removed from saved");
    render();
  }

  if (target.matches("[data-compare]")) {
    const id = target.dataset.compare;
    if (state.compare.includes(id)) {
      state.compare = state.compare.filter((item) => item !== id);
      toast("Removed from compare");
    } else if (state.compare.length >= 3) {
      toast("Compare is limited to 3 deals");
    } else {
      state.compare = [...state.compare, id];
      toast("Added to compare");
    }
    save("leasesnipe:compare", state.compare);
    render();
  }

  if (target.matches("[data-brand]")) {
    state.brand = target.dataset.brand;
    renderSearch();
  }

  if (target.matches("[data-type]")) {
    state.type = target.dataset.type;
    renderSearch();
  }

  if (target.matches("[data-choice-brand]")) {
    const brand = target.dataset.choiceBrand;
    state.prefs.brands = state.prefs.brands.includes(brand)
      ? state.prefs.brands.filter((item) => item !== brand)
      : [...state.prefs.brands, brand];
    renderChoices();
  }

  if (target.matches("[data-choice-type]")) {
    const type = target.dataset.choiceType;
    state.prefs.types = state.prefs.types.includes(type)
      ? state.prefs.types.filter((item) => item !== type)
      : [...state.prefs.types, type];
    renderChoices();
  }
});

document.querySelector("#searchInput").addEventListener("input", (event) => {
  state.search = event.target.value;
  renderSearch();
});

document.querySelector("#paymentFilter").addEventListener("input", (event) => {
  state.maxPayment = Number(event.target.value);
  renderSearch();
});

document.querySelector("#scoreFilter").addEventListener("input", (event) => {
  state.minScore = Number(event.target.value);
  renderSearch();
});

document.querySelector("#profilePreset").addEventListener("change", (event) => {
  applyProfile(event.target.value);
  render();
});

document.querySelector("#newProfilePreset").addEventListener("click", createProfileFromCurrent);
document.querySelector("#closeProfileModal").addEventListener("click", () => document.querySelector("#profileModal").close());
document.querySelector("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  addProfileFromModal();
});

document.querySelector("#paymentLabel").addEventListener("dblclick", () => {
  editSliderValue({
    labelId: "#paymentLabel",
    inputId: "#paymentFilter",
    min: 250,
    max: 950,
    step: 25,
    prefix: "$",
    onCommit: (value) => {
      state.maxPayment = value;
    },
  });
});

document.querySelector("#scoreLabel").addEventListener("dblclick", () => {
  editSliderValue({
    labelId: "#scoreLabel",
    inputId: "#scoreFilter",
    min: 50,
    max: 96,
    step: 1,
    onCommit: (value) => {
      state.minScore = value;
    },
  });
});

document.querySelectorAll("#calcMsrp, #calcSale, #calcDown, #calcTerm").forEach((input) => {
  input.addEventListener("input", calculateLease);
});

document.querySelector("#startOnboarding").addEventListener("click", () => {
  fillPreferenceForm();
  document.querySelector("#onboardingModal").showModal();
});

document.querySelector("#editPreferences").addEventListener("click", () => {
  fillPreferenceForm();
  document.querySelector("#onboardingModal").showModal();
});

document.querySelector("#profileShortcut").addEventListener("click", () => setTab("profile"));
document.querySelector("#openFilters").addEventListener("click", () => setTab("search"));
document.querySelector("#closeOnboarding").addEventListener("click", () => document.querySelector("#onboardingModal").close());
document.querySelector("#closeScoreModal").addEventListener("click", () => document.querySelector("#scoreModal").close());

document.querySelector("#onboardingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.prefs = {
    ...state.prefs,
    zip: document.querySelector("#prefZip").value || MARKET.zip,
    radius: Number(document.querySelector("#prefRadius").value),
    budget: Number(document.querySelector("#prefBudget").value),
    payment: Number(document.querySelector("#prefPayment").value),
    mileage: document.querySelector("#prefMileage").value,
    term: document.querySelector("#prefTerm").value,
    down: document.querySelector("#prefDown").value,
  };
  save("leasesnipe:prefs", state.prefs);
  document.querySelector("#onboardingModal").close();
  toast("Snipe profile saved");
  render();
});

document.querySelector("#clearSaved").addEventListener("click", () => {
  state.saved = [];
  save("leasesnipe:saved", state.saved);
  render();
});

document.querySelector("#clearCompare").addEventListener("click", () => {
  state.compare = [];
  save("leasesnipe:compare", state.compare);
  render();
});

document.querySelector("#resetApp").addEventListener("click", () => {
  localStorage.removeItem("leasesnipe:prefs");
  localStorage.removeItem("leasesnipe:profiles");
  localStorage.removeItem("leasesnipe:activeProfileId");
  localStorage.removeItem("leasesnipe:saved");
  localStorage.removeItem("leasesnipe:compare");
  state.prefs = { ...DEFAULT_PREFS };
  state.profiles = [];
  state.activeProfileId = "";
  state.saved = [];
  state.compare = [];
  toast("LeaseSnipe reset");
  render();
});

const hadPrefsBeforeProfile = !!localStorage.getItem("leasesnipe:prefs");
if (state.activeProfileId) applyProfile(state.activeProfileId, false);

if (!hadPrefsBeforeProfile) {
  requestAnimationFrame(() => {
    fillPreferenceForm();
    document.querySelector("#onboardingModal").showModal();
  });
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

render();
