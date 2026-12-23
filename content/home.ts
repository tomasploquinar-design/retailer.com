/**
 * Homepage copy. Savings figures are illustrative estimates for a typical
 * independent grocery store, not customer results.
 */

export const nav = {
  links: [
    { label: "Distributors", href: "#distributors" },
    { label: "Prices", href: "#prices" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Savings", href: "#savings" },
  ],
};

export const cta = {
  review: "Get a store ops review",
  storeLabel: "Your store name",
};

export const hero = {
  titleLead: "The wholesale ordering agent for",
  storeTypes: [
    "independent grocers",
    "specialty markets",
    "natural food stores",
    "neighborhood supermarkets",
    "butcher & cheese shops",
  ],
  sub: "One AI agent compares case prices across KeHE, UNFI, Faire, Airgoods and more, then orders from all of them in one place.",
};

export const channels = {
  title: "Every distributor, one order",
  sub: "Stop logging in to a different portal for each one. Tell one agent what the store needs, and it orders across the wholesale channels grocers buy from.",
  groups: [
    { label: "Wholesale distributors", names: ["KeHE", "UNFI", "C&S Wholesale", "AWG"] },
    { label: "Wholesale marketplaces", names: ["Faire", "Airgoods", "Mable"] },
    { label: "Local and direct", names: ["Regional distributors", "Farms", "Brands"] },
  ],
};

export const prices = {
  title: "Same case, four wholesale prices",
  sub: "The Ordering Agent compares the case price at each distributor, on every line, before it drafts your order.",
  footnote: "Example prices, not live quotes.",
};

export const day = {
  title: "One approval, every distributor",
  sub: "The agent does the checking, comparing and chasing. Nothing is sent until you approve it.",
  steps: [
    { time: "5:40 am", who: "agent", title: "Checks your pars", text: "Finds everything that is running low." },
    { time: "5:42 am", who: "agent", title: "Compares distributors", text: "Picks the best case price for each line." },
    { time: "5:45 am", who: "agent", title: "Builds one order", text: "Every distributor on one screen, ready to read." },
    { time: "7:10 am", who: "you", title: "Approve the order", text: "Change a quantity first if you like." },
    { time: "7:12 am", who: "agent", title: "Sends every PO", text: "Each distributor gets its own purchase order." },
    { time: "2:00 pm", who: "agent", title: "Chases the quiet ones", text: "Follows up with distributors that have not confirmed." },
  ],
} as const;

export const savings = {
  title: "What better ordering could be worth",
  slider: { min: 1_000_000, max: 20_000_000, step: 500_000, initial: 5_000_000 },
  rates: {
    grossMargin: 0.279,
    wasteShareOfSales: 0.004,
    buyShareOfPurchases: 0.003,
    hoursPerWeeklySalesDollar: 6 / 75000,
  },
  footnote:
    "Illustrative estimate for a typical independent grocery store: 0.3% off purchases, and over-ordering waste cut by 0.4% of sales.",
};

export const finalCta = {
  title: "See what your next wholesale order should cost.",
};

export const demoForm = {
  title: "Get a store ops review",
  sub: "Tell us about the store. We will follow up to schedule the review.",
  locations: ["1", "2–5", "6–15", "16+"],
  success: "Thanks — we will follow up within one business day.",
  failure: "Your request did not go through. Your details are still here, so please try again in a minute.",
};
