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
  title: "Six agents built for grocery operations",
  items: [
    { id: "counting", name: "Inventory counting", line: "Turns shelf counts into an on-hand number the store can trust." },
    { id: "invoice", name: "Invoice processing & reconciliation", line: "Matches each invoice to the delivery and drafts the missing credit." },
    { id: "inventory", name: "Inventory & vendor management", line: "Suggests what to order and which vendor should fill it." },
    { id: "price", name: "Price engineering", line: "Compares case costs and flags shelf prices that lag." },
    { id: "payables", name: "Accounts payable & accounting automation", line: "Queues approved invoices and prepares the payment batch." },
    { id: "analytics", name: "Cost analytics", line: "Shows where cost, shrink, and margin moved this week." },
  ],
};

export const agentStage = {
  frames: [
    { id: "counting", title: "Inventory counting", status: "Aisle 4 count posted", detail: "Hass avocados · count short 4" },
    { id: "invoice", title: "Invoice processing & reconciliation", status: "3 exceptions found", detail: "Draft credit · $101.90" },
    { id: "inventory", title: "Inventory & vendor management", status: "Thursday order drafted", detail: "Bananas · Co-op $28.60" },
    { id: "price", title: "Price engineering", status: "4 shelf prices lag cost", detail: "Eggs · suggested retail $3.49" },
    { id: "payables", title: "Accounts payable & accounting automation", status: "Payment batch ready", detail: "11 approved invoices" },
    { id: "analytics", title: "Cost analytics", status: "Week of Dec 14", detail: "Produce shrink · 4.6%" },
  ],
};

export const savings = {
  title: "What a typical store can recover",
  presets: [
    { id: "2m", label: "$2M", annualSales: 2_000_000 },
    { id: "5m", label: "$5M", annualSales: 5_000_000 },
    { id: "10m", label: "$10M", annualSales: 10_000_000 },
  ],
  rates: {
    grossMargin: 0.279,
    countingShareOfSales: 0.0025,
    invoiceShareOfPurchases: 0.004,
    inventoryShareOfSales: 0.0035,
    priceShareOfPurchases: 0.01,
    payablesShareOfPurchases: 0.0015,
    analyticsShareOfSales: 0.001,
    hoursPerWeeklySalesDollar: 12 / 75000,
  },
  metrics: [
    { id: "margin", label: "Annual margin recovered" },
    { id: "hours", label: "Weekly hours saved" },
    { id: "credits", label: "Missed invoice credits caught" },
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
