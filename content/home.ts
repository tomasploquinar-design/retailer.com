/**
 * Homepage copy. Savings figures are illustrative estimates for a typical
 * independent grocery store, not customer results.
 */

export const nav = {
  links: [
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

export const prices = {
  title: "One case, four different prices",
  sub: "The Ordering Agent checks every supplier you buy from, on every line, before it drafts the order.",
  footnote: "Example suppliers and prices.",
};

export const day = {
  title: "Order day takes one tap",
  sub: "The agent does the checking, comparing and chasing. Nothing is sent until you approve it.",
  steps: [
    { time: "5:40 am", who: "agent", title: "Checks your pars", text: "Finds everything that is running low." },
    { time: "5:42 am", who: "agent", title: "Compares suppliers", text: "Picks the best price for each line." },
    { time: "5:45 am", who: "agent", title: "Drafts the POs", text: "One for each supplier, ready to read." },
    { time: "7:10 am", who: "you", title: "Approve the order", text: "Change a quantity first if you like." },
    { time: "7:12 am", who: "agent", title: "Sends every PO", text: "Each supplier gets their own order." },
    { time: "2:00 pm", who: "agent", title: "Chases the quiet ones", text: "Follows up with vendors who have not confirmed." },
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
  title: "See what your next order should cost.",
};

export const demoForm = {
  title: "Get a store ops review",
  sub: "Tell us about the store. We will follow up to schedule the review.",
  locations: ["1", "2–5", "6–15", "16+"],
  success: "Thanks — we will follow up within one business day.",
  failure: "Your request did not go through. Your details are still here, so please try again in a minute.",
};
