/**
 * Homepage copy. Savings figures are illustrative estimates for a typical
 * independent grocery store, not customer results.
 */

export const nav = {
  links: [
    { label: "Agents", href: "#agents" },
    { label: "Savings", href: "#savings" },
  ],
};

export const cta = {
  review: "Get a store ops review",
};

export const hero = {
  titleLead: "The AI platform for",
  storeTypes: [
    "independent grocers",
    "specialty markets",
    "natural food stores",
    "neighborhood supermarkets",
    "butcher & cheese shops",
  ],
  sub: "Stop losing margin to back-office work.",
};

export const agents = {
  title: "Two agents for counting and ordering",
  counting: {
    name: "Voice AI Inventory Counting",
    line: "Walk the aisle and count out loud. The count is captured as you speak.",
    transcript: "Hass avocados, six. Whole milk, eighteen. Eggs, four — low.",
    counts: [
      { item: "Hass avocados", qty: "6", note: "Low" },
      { item: "Whole milk, gal", qty: "18", note: "" },
      { item: "Large eggs", qty: "4", note: "Low" },
    ],
  },
  ordering: {
    name: "Inventory Ordering",
    line: "Live counts become a vendor order. You approve it before anything is sent.",
    rows: [
      { item: "Hass avocados", qty: "4 cs", vendor: "Co-op", price: "$30.75" },
      { item: "Whole milk, gal", qty: "12 cs", vendor: "DSD", price: "$13.72" },
      { item: "Large eggs", qty: "6 cs", vendor: "Co-op", price: "$41.85" },
    ],
  },
};

export const savings = {
  title: "What counting and ordering can recover",
  presets: [
    { id: "2m", label: "$2M", annualSales: 2_000_000 },
    { id: "5m", label: "$5M", annualSales: 5_000_000 },
    { id: "10m", label: "$10M", annualSales: 10_000_000 },
  ],
  rates: {
    grossMargin: 0.279,
    wasteShareOfSales: 0.006,
    buyShareOfPurchases: 0.004,
    hoursPerWeeklySalesDollar: 8 / 75000,
  },
  metrics: [
    { id: "hours", label: "Weekly counting and ordering hours saved" },
    { id: "waste", label: "Annual shrink and over-order waste avoided" },
    { id: "margin", label: "Annual margin recovered" },
  ],
  footnote: "Illustrative estimates for a typical independent grocery store.",
};

export const finalCta = {
  title: "See where the margin is going.",
};

export const demoForm = {
  title: "Get a store ops review",
  sub: "Tell us about the store. We will follow up to schedule the review.",
  locations: ["1", "2–5", "6–15", "16+"],
  success: "Thanks — we will follow up within one business day.",
};
