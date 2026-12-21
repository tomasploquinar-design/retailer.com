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
  titleLead: "Store operations for",
  storeTypes: [
    "independent grocers",
    "specialty markets",
    "natural food stores",
    "neighborhood supermarkets",
    "butcher & cheese shops",
  ],
  sub: "Six agents handle counting, invoices, vendors, pricing, payables, and cost. You approve anything that spends money or changes a price.",
};

export const savings = {
  eyebrow: "Savings",
  title: "A weekly number across the six workflows.",
  sub: "Pick a store size. Each line maps to one agent. Figures are illustrative estimates for a typical independent grocer, not customer results.",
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
    countingShareOfSales: 0.0025,
    invoiceShareOfPurchases: 0.004,
    inventoryShareOfSales: 0.0035,
    priceShareOfPurchases: 0.01,
    payablesShareOfPurchases: 0.0015,
    analyticsShareOfSales: 0.001,
    hoursPerWeeklySalesDollar: 12 / 75000,
  },
  lines: [
    {
      id: "counting",
      title: "Inventory counting",
      body: "Variance from counts that do not match the shelf or the back room.",
    },
    {
      id: "invoice",
      title: "Invoice processing and reconciliation",
      body: "Shorts, damages, and prices that never get matched to the delivery.",
    },
    {
      id: "inventory",
      title: "Inventory and vendor management",
      body: "A slice of shrink from ordering more than the store will sell.",
    },
    {
      id: "price",
      title: "Price engineering",
      body: "Same item, different case cost, and shelf prices that lag the new cost.",
    },
    {
      id: "payables",
      title: "Accounts payable and accounting automation",
      body: "Duplicate bills, missed credits, and invoices waiting to be posted.",
    },
    {
      id: "analytics",
      title: "Cost analytics",
      body: "Category cost changes that sit unnoticed until the month is closed.",
    },
  ],
  totalLabel: "Illustrative weekly savings",
  annualLabel: "About this much over a year",
  hoursLabel: "Owner or manager hours back each week",
  disclaimer:
    "Illustrative estimate for a typical independent grocery store, based on weekly sales. Purchases assume a 27.9% gross margin (NGA/FMS, 2026). Recovery rates are conservative planning figures, not measured results from Retailer.com customers. A store ops review uses your counts, invoices, and price files.",
  source:
    "Industry context: independent grocers averaged 3.9% shrink and 6.6% out-of-stocks in fiscal 2025. Source: NGA/FMS Independent Grocers Financial Study, 2026.",
};

export const agents = {
  eyebrow: "The agents",
  title: "Six agents. One job each.",
  sub: "They count, match, order, price, pay, and explain cost. You approve the decisions.",
  items: [
    {
      id: "counting",
      name: "Inventory counting",
      does: "Turns shelf and back-room counts into an on-hand number the rest of the store can trust.",
      dayToDay: [
        "Collects counts by department and flags gaps against the last POS on-hand.",
        "Calls out items that were counted twice, skipped, or entered in the wrong pack.",
        "Updates the working inventory so ordering and invoices use the same number.",
      ],
    },
    {
      id: "invoice",
      name: "Invoice processing and reconciliation",
      does: "Reads the invoice, matches it to the order and the receiving count, and drafts the credit.",
      dayToDay: [
        "Pulls line items from PDFs, EDI, and portal invoices.",
        "Flags shorts, damages, and prices that do not match the deal sheet.",
        "Holds the invoice until the credit is claimed or you approve the exception.",
      ],
    },
    {
      id: "inventory",
      name: "Inventory and vendor management",
      does: "Watches what is on hand, what is coming, and which vendor should fill the next order.",
      dayToDay: [
        "Suggests reorder quantities from sales, counts, and inbound deliveries.",
        "Keeps vendor catalogs, pack sizes, and lead times in one place.",
        "Respects wholesaler minimums so a cheaper case does not break the agreement.",
      ],
    },
    {
      id: "price",
      name: "Price engineering",
      does: "Compares supplier case costs and shows where the shelf price no longer covers the new cost.",
      dayToDay: [
        "Lines up wholesaler, DSD, and local prices by UPC and pack size.",
        "Flags items whose cost moved and whose retail margin fell below your target.",
        "Drafts the price or supplier change. You approve it before anything goes live.",
      ],
    },
    {
      id: "payables",
      name: "Accounts payable and accounting automation",
      does: "Queues approved invoices for payment and posts the matching entries.",
      dayToDay: [
        "Groups invoices by vendor, due date, and credit memo.",
        "Stops a bill that was already paid or does not match a received order.",
        "Prepares the payable batch and the accounting export for your bookkeeper.",
      ],
    },
    {
      id: "analytics",
      name: "Cost analytics",
      does: "Shows where cost, shrink, and margin moved this week, by department and vendor.",
      dayToDay: [
        "Tracks case-cost changes as invoices land.",
        "Breaks out shrink and waste by department after counts post.",
        "Surfaces the few items that moved margin, instead of a full spreadsheet.",
      ],
    },
  ],
};

export const agentStage = {
  label: "Demo data",
  frames: [
    {
      id: "counting",
      title: "Inventory counting",
      status: "Aisle 4 count posted",
      rows: [
        { label: "Whole milk, gal", value: "18 on hand" },
        { label: "Large eggs, 15 dz", value: "6 on hand" },
        { label: "Hass avocados", value: "Count short 4" },
      ],
    },
    {
      id: "invoice",
      title: "Invoice processing and reconciliation",
      status: "3 exceptions on INV\u20112841",
      rows: [
        { label: "Roma tomatoes", value: "Short 2 cs" },
        { label: "Spring mix", value: "1 cs damaged" },
        { label: "Draft credit", value: "$101.90" },
      ],
    },
    {
      id: "inventory",
      title: "Inventory and vendor management",
      status: "Thursday order draft",
      rows: [
        { label: "Bananas, 40 lb", value: "Co-op $28.60" },
        { label: "Canola oil, 35 lb", value: "Hold · minimum" },
        { label: "Milk, 4 gal", value: "DSD $13.72" },
      ],
    },
    {
      id: "price",
      title: "Price engineering",
      status: "4 shelf prices lag cost",
      rows: [
        { label: "Eggs, dozen", value: "Cost +$0.18" },
        { label: "Target margin", value: "32%" },
        { label: "Suggested retail", value: "$3.49" },
      ],
    },
    {
      id: "payables",
      title: "Accounts payable and accounting automation",
      status: "Payment batch ready",
      rows: [
        { label: "Approved invoices", value: "11" },
        { label: "Held for credit", value: "2" },
        { label: "Due this week", value: "$18,420" },
      ],
    },
    {
      id: "analytics",
      title: "Cost analytics",
      status: "Week of Dec 14",
      rows: [
        { label: "Produce shrink", value: "4.6%" },
        { label: "Dairy cost", value: "+1.2 pts" },
        { label: "Items to review", value: "7" },
      ],
    },
  ],
};

export const operate = {
  eyebrow: "Price engineering",
  title: "Compare every source, then approve the change.",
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
  eyebrow: "Invoice processing and reconciliation",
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
      title: "Send counts, invoices, price files, and a POS export",
      body: "Spreadsheets, PDFs, EDI, or portal downloads are enough. You do not rebuild the catalog by hand.",
    },
    {
      title: "We match items and turn the six agents on",
      body: "UPCs and pack sizes get lined up across vendors. You review the first drafts before anything posts or goes out.",
    },
    {
      title: "You approve. The agents keep watch.",
      body: "Counts, credits, orders, prices, payables, and cost changes come back as a short list of decisions.",
    },
  ],
};

export const integrations = {
  title: "Works with the files and systems you already have",
  items: ["Grocery POS", "Wholesaler price files", "Vendor invoices", "EDI and PDFs", "Receiving counts", "Accounting export"],
};

export const founder = {
  title: "Built for the work after the doors close.",
  body: "Independent grocers run on thin margins. The money leaks out in bad counts, unpaid credits, shrink, stale shelf prices, and invoices waiting to be posted. Retailer.com is building the six agents that take that work on.",
};

export const pricing = {
  title: "One monthly price for the six store ops agents.",
  bullets: [
    "Counting, invoices, vendors, pricing, payables, and cost analytics",
    "You approve orders, credits, and price changes",
    "No commissions and no long-term contract",
  ],
  priceSuffix: "/month",
  button: "Request a demo",
};

export const faq = {
  title: "Questions grocers ask us",
  items: [
    {
      q: "How does inventory counting work with my POS?",
      a: "Counts post against the on-hand number from your POS. The counting agent flags gaps, skipped items, and pack-size mistakes before ordering or invoices use that inventory.",
    },
    {
      q: "What do you need to reconcile an invoice?",
      a: "The invoice, the purchase order or order confirmation, and a receiving count. Photos of damages help when you have them. The agent drafts the credit; you approve it.",
    },
    {
      q: "Will vendor management conflict with my wholesaler agreement?",
      a: "It is built not to. You can enter volume commitments, and the agent will only flag switches that keep you within them. You decide every change.",
    },
    {
      q: "What does price engineering change?",
      a: "It compares supplier case costs and shows shelf prices that no longer hit your margin after a cost change. Nothing on the shelf or in an order changes until you approve it.",
    },
    {
      q: "Does accounts payable pay a vendor without asking me?",
      a: "No. The agent queues approved invoices, holds exceptions, and prepares the payment batch and accounting export. You release payment.",
    },
    {
      q: "What does cost analytics show?",
      a: "Weekly cost, shrink, and margin by department and vendor, using the counts and invoices already in the system. It points to the items that moved, not a full data dump.",
    },
    {
      q: "How do you get supplier pricing?",
      a: "We import the price files and catalogs your suppliers already send — EDI, spreadsheets, PDFs, or portal exports — and match them by UPC and pack size. Your pricing stays private to your account.",
    },
    {
      q: "Do I own my store data?",
      a: "Yes. Counts, invoices, inventory, price files, and payables records stay yours, and you can export them.",
    },
  ] satisfies Faq[],
};

export const finalCta = {
  title: "Bring last month's counts, invoices, and price files.",
  sub: "We will walk through counting gaps, missed credits, vendor costs, shelf prices, payables, and where cost moved.",
};

export const footer = {
  blurb: "AI agents for independent grocery store operations.",
  links: nav.links,
};

export const demoForm = {
  demoTitle: "Request a demo",
  reviewTitle: "Request a store ops review",
  demoSub: "We will walk through the six agents on a sample store, then talk about yours.",
  reviewSub: "Share how the store counts, receives, prices, and pays vendors. We will tell you what an ops review needs from you.",
  locations: ["1", "2–5", "6–15", "16+"],
  interests: [
    "Inventory counting",
    "Invoice reconciliation",
    "Vendors and inventory",
    "Price engineering",
    "Payables",
    "Cost analytics",
  ],
  success: "Thanks — we will follow up within one business day.",
};
