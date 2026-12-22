/**
 * Homepage copy. Savings figures are illustrative estimates for a typical
 * independent grocery store, not customer results.
 */

export const nav = {
  links: [
    { label: "Ordering", href: "#agents" },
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
  sub: "Buy from all your suppliers in one place, at the best price available.",
};

export const agents = {
  title: "The Ordering Agent",
  name: "Ordering Agent",
  line: "Tracks pars, drafts distributor POs, and follows up with vendors. You approve before anything is sent.",
  frames: [
    {
      id: "par",
      label: "01  Pars",
      title: "Below par",
      rows: [
        { item: "Hass avocados", detail: "6 on hand · par 24", note: "Reorder" },
        { item: "Whole milk, gal", detail: "18 on hand · par 36", note: "Reorder" },
        { item: "Large eggs", detail: "4 on hand · par 20", note: "Reorder" },
      ],
      footer: "3 items need a reorder",
    },
    {
      id: "po",
      label: "02  Order",
      title: "Thursday order draft",
      rows: [
        { item: "Hass avocados", detail: "4 cs · Co-op", price: "$30.75" },
        { item: "Whole milk, gal", detail: "12 cs · DSD", price: "$13.72" },
        { item: "Large eggs", detail: "6 cs · Co-op", price: "$41.85" },
      ],
      footer: "Ready for approval",
    },
    {
      id: "follow",
      label: "03  Follow-up",
      title: "Vendor follow-up",
      rows: [
        { item: "Co-op produce", detail: "PO-1842 · sent 7:12am", note: "Confirmed" },
        { item: "DSD dairy", detail: "PO-1843 · sent 7:12am", note: "Waiting" },
        { item: "Egg vendor", detail: "PO-1844 · delivery Friday", note: "Scheduled" },
      ],
      footer: "Follow-ups stay with the agent",
    },
  ],
} as const;

export const savings = {
  title: "What better ordering can recover",
  presets: [
    { id: "2m", label: "$2M", annualSales: 2_000_000 },
    { id: "5m", label: "$5M", annualSales: 5_000_000 },
    { id: "10m", label: "$10M", annualSales: 10_000_000 },
  ],
  rates: {
    grossMargin: 0.279,
    wasteShareOfSales: 0.004,
    buyShareOfPurchases: 0.003,
    hoursPerWeeklySalesDollar: 6 / 75000,
  },
  metrics: [
    { id: "hours", label: "Weekly ordering hours saved" },
    { id: "waste", label: "Annual over-order waste avoided" },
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
