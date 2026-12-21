/**
 * All homepage copy lives here so it can be edited without touching JSX.
 *
 * Savings figures on this page are illustrative estimates for a typical
 * independent grocery store. They are not customer results.
 */

export interface Faq {
  q: string;
  a: string;
}

export const nav = {
  links: [
    { label: "Savings", href: "#savings" },
    { label: "Agents", href: "#agents" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

export const cta = {
  demo: "Request a demo",
  review: "Request a store ops review",
};

export const hero = {
  eyebrow: "For independent grocers",
  title: "See what the back of your store is costing you.",
  sub: "Retailer.com builds agents that compare supplier prices, check invoices against the delivery, watch inventory, and take payroll and lease work off the owner's desk.",
};

export const savings = {
  eyebrow: "Savings",
  title: "A weekly number you can check against your own books.",
  sub: "Pick a store size. The breakdown uses grocery math — purchases, invoices, shrink, and hours — and is labeled as an illustrative estimate, not a customer result.",
  weeklySalesLabel: "Weekly store sales",
  presets: [
    { id: "one", label: "One store", weeklySales: 75000 },
    { id: "few", label: "2–3 stores", weeklySales: 180000 },
    { id: "many", label: "4+ stores", weeklySales: 360000 },
  ],
  /**
   * Illustrative recovery rates for a typical independent grocer.
   * Purchases are derived from weekly sales using the 27.9% gross margin
   * in the 2026 NGA/FMS Independent Grocers Financial Study.
   */
  rates: {
    grossMargin: 0.279,
    supplierShareOfPurchases: 0.01,
    invoiceShareOfPurchases: 0.004,
    inventoryShareOfSales: 0.004,
    /** Illustrative back-office hours: 12 hours at $75,000 weekly sales. */
    hoursPerWeeklySalesDollar: 12 / 75000,
  },
  lines: [
    {
      id: "supplier",
      title: "Supplier price gaps",
      body: "Same item, different case cost across the wholesaler, DSD, and local suppliers.",
    },
    {
      id: "invoice",
      title: "Missed invoice credits",
      body: "Shorts, damages, and price mismatches that never get claimed.",
    },
    {
      id: "inventory",
      title: "Inventory waste",
      body: "A slice of shrink from ordering more perishable product than the store will sell.",
    },
    {
      id: "hours",
      title: "Back-office hours",
      body: "Ordering, invoice matching, counts, payroll, and lease paperwork.",
    },
  ],
  totalLabel: "Illustrative weekly savings",
  annualLabel: "About this much over a year",
  hoursLabel: "Owner or manager hours back each week",
  disclaimer:
    "Illustrative estimate for a typical independent grocery store, based on weekly sales. Purchases assume a 27.9% gross margin (NGA/FMS, 2026). Recovery rates are conservative planning figures, not measured results from Retailer.com customers. A store ops review uses your price files and invoices.",
  source:
    "Industry context: independent grocers averaged 3.9% shrink and 6.6% out-of-stocks in fiscal 2025. Source: NGA/FMS Independent Grocers Financial Study, 2026.",
};

export const agents = {
  eyebrow: "The agents",
  title: "Five agents. Each one owns a job in the store.",
  sub: "They do the matching, drafting, and chasing. You approve anything that spends money or files a claim.",
  items: [
    {
      id: "ordering",
      name: "Ordering & Supplier Price Agent",
      does: "Compares this week's price files and drafts every supplier order.",
      dayToDay: [
        "Lines up the wholesaler, DSD, and local prices for each item, by pack size.",
        "Respects volume commitments so a cheaper case does not break the supply agreement.",
        "Drafts each supplier's order. You approve it before anything is sent.",
      ],
    },
    {
      id: "invoice",
      name: "Invoice & Vendor Credit Agent",
      does: "Checks every invoice against what arrived and what you were quoted.",
      dayToDay: [
        "Matches the invoice to the purchase order and the receiving count.",
        "Flags shorts, damages, and prices that do not match the deal sheet.",
        "Drafts the credit request so the claim does not sit in a drawer.",
      ],
    },
    {
      id: "inventory",
      name: "Inventory & Margin Agent",
      does: "Watches what is on hand, what is coming, and what is not turning.",
      dayToDay: [
        "Uses sales and on-hand counts to suggest reorder quantities.",
        "Calls out items that will expire or sit past a normal turn.",
        "Shows which categories are giving margin back through waste or overbuying.",
      ],
    },
    {
      id: "payroll",
      name: "Payroll Agent",
      does: "Gets hours, overtime, and missing punches ready before payroll is due.",
      dayToDay: [
        "Collects clock-ins and flags missed punches and unexpected overtime.",
        "Prepares the payroll summary for the owner or bookkeeper to review.",
        "Keeps a record of who worked which department that week.",
      ],
    },
    {
      id: "lease",
      name: "Real Estate & Lease Ops Agent",
      does: "Tracks the lease, CAM charges, and dates that cost money if they slip.",
      dayToDay: [
        "Keeps renewal, option, and notice dates in one place.",
        "Checks CAM and occupancy invoices against the lease terms.",
        "Flags charges that do not match what the lease says you owe.",
      ],
    },
  ],
};

export const operate = {
  eyebrow: "Ordering & Supplier Price Agent",
  title: "Compare every source, then approve the orders.",
  sub: "Sample price files for a typical independent. Switch items, keep your wholesaler minimums, and see the draft orders.",
  demo: {
    label: "Demo data",
    lastSynced: "Last synced today, 6:02 AM",
    contractToggle: "Respect my supply agreement minimums",
    contractHint: "Greyed-out prices would put you under a committed volume with your primary wholesaler.",
    agentButton: "Draft orders for approval",
    agentDone: "Draft orders ready for your approval",
    agentNote: "Demo — no orders are sent.",
  },
  note: "Works alongside your existing wholesaler relationship.",
};

export const invoices = {
  eyebrow: "Invoice & Vendor Credit Agent",
  title: "Catch the credit before the invoice is paid.",
  sub: "A sample produce delivery. The agent matches the invoice to the count and drafts the claim.",
  rows: [
    { item: "Roma tomatoes, 25 lb", ordered: "8 cs", received: "6 cs", issue: "Short 2 cases", credit: "$48.00" },
    { item: "Hass avocados, 48 ct", ordered: "4 cs", received: "4 cs", issue: "Price over deal sheet", credit: "$22.40" },
    { item: "Spring mix, 3 lb", ordered: "6 cs", received: "5 cs", issue: "1 case damaged", credit: "$31.50" },
  ],
  total: "$101.90",
  note: "Demo data. On a live store, credits come from your invoices and receiving counts.",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Start with last month's paperwork.",
  steps: [
    {
      title: "Send price files, invoices, and a POS export",
      body: "Spreadsheets, PDFs, EDI, or portal downloads are enough. You do not rebuild the catalog by hand.",
    },
    {
      title: "We match items and turn the agents on",
      body: "UPCs and pack sizes get lined up across suppliers. You review the first drafts before anything goes out.",
    },
    {
      title: "You approve. The agents keep watch.",
      body: "Orders, credits, counts, payroll, and lease dates come back as a short list of decisions.",
    },
  ],
};

export const integrations = {
  title: "Works with the files and systems you already have",
  items: ["Grocery POS", "Wholesaler price files", "DSD invoices", "EDI and PDFs", "Receiving counts", "Timeclock exports"],
};

export const founder = {
  title: "Built for the work after the doors close.",
  body: "Independent grocers run on thin margins. The money leaks out in case costs, unpaid credits, shrink, and hours spent on paperwork. Retailer.com is building the agents that take that work on.",
};

export const pricing = {
  title: "One monthly price for the store ops agents.",
  bullets: [
    "Ordering, invoices, inventory, payroll, and lease ops",
    "You approve orders and credit claims",
    "No commissions and no long-term contract",
  ],
  priceSuffix: "/month",
  button: "Request a demo",
};

export const faq = {
  title: "Questions grocers ask us",
  items: [
    {
      q: "Will this conflict with my wholesaler agreement?",
      a: "It is built not to. You can enter volume commitments, and the Ordering Agent will only flag switches that keep you within them. You decide every change.",
    },
    {
      q: "How do you get supplier pricing?",
      a: "We import the price files and catalogs your suppliers already send — EDI, spreadsheets, PDFs, or portal exports — and match them by UPC and pack size. Your pricing stays private to your account.",
    },
    {
      q: "Does an agent order or file a credit without asking me?",
      a: "No. Agents draft orders and credit requests. You approve them. You can auto-approve specific items later if you want.",
    },
    {
      q: "What do you need from me to check invoices?",
      a: "The invoice, the purchase order or order confirmation, and a receiving count. Photos of damages help when you have them.",
    },
    {
      q: "Which POS systems do you work with?",
      a: "We connect to grocery POS systems to read sales and on-hand inventory. Tell us yours on a demo call and we will confirm the connection before you sign up.",
    },
    {
      q: "How long does setup take?",
      a: "Most stores can review the first matched catalog and draft orders within two weeks, once we have price files, recent invoices, and a POS export.",
    },
    {
      q: "Do I own my store data?",
      a: "Yes. Price files, invoices, inventory, and payroll records stay yours, and you can export them.",
    },
  ] satisfies Faq[],
};

export const finalCta = {
  title: "Bring last month's invoices and price files.",
  sub: "We will walk through where the store is overpaying, which credits were missed, and how many hours the back office is taking.",
};

export const footer = {
  blurb: "AI agents for independent grocery store operations.",
  links: nav.links,
};

export const demoForm = {
  demoTitle: "Request a demo",
  reviewTitle: "Request a store ops review",
  demoSub: "We will walk through the agents on a sample store, then talk about yours.",
  reviewSub: "Share how the store buys, receives, and closes the books. We will tell you what an ops review needs from you.",
  locations: ["1", "2–5", "6–15", "16+"],
  interests: ["Ordering", "Invoices", "Inventory", "Payroll", "Leases"],
  success: "Thanks — we will follow up within one business day.",
};
