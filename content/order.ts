/**
 * Sample order used by the hero demo and the price comparison.
 * Suppliers and prices are illustrative; both sections label them as examples.
 */
export interface Offer {
  supplier: string;
  price: number;
}

export interface OrderItem {
  id: string;
  name: string;
  pack: string;
  unit: string;
  unitsPerCase: number;
  onHand: number;
  par: number;
  cases: number;
  /** Supplier the store buys from out of habit. */
  usual: string;
  offers: Offer[];
}

export const orderItems: OrderItem[] = [
  {
    id: "avocados",
    name: "Hass avocados",
    pack: "48 ct case",
    unit: "each",
    unitsPerCase: 48,
    onHand: 22,
    par: 200,
    cases: 4,
    usual: "Broadline",
    offers: [
      { supplier: "Broadline", price: 36.9 },
      { supplier: "Co-op", price: 30.75 },
      { supplier: "Produce house", price: 33.25 },
      { supplier: "Cash & carry", price: 32.4 },
    ],
  },
  {
    id: "milk",
    name: "Whole milk",
    pack: "4 × 1 gal case",
    unit: "gal",
    unitsPerCase: 4,
    onHand: 18,
    par: 66,
    cases: 12,
    usual: "Co-op",
    offers: [
      { supplier: "Broadline", price: 15.4 },
      { supplier: "Co-op", price: 14.35 },
      { supplier: "Local dairy", price: 13.72 },
      { supplier: "Cash & carry", price: 14.95 },
    ],
  },
  {
    id: "eggs",
    name: "Large eggs",
    pack: "15 dozen case",
    unit: "doz",
    unitsPerCase: 15,
    onHand: 11,
    par: 100,
    cases: 6,
    usual: "Broadline",
    offers: [
      { supplier: "Broadline", price: 47.6 },
      { supplier: "Egg farm", price: 43.1 },
      { supplier: "Cash & carry", price: 44.75 },
      { supplier: "Co-op", price: 41.85 },
    ],
  },
  {
    id: "oil",
    name: "Olive oil",
    pack: "12 × 500 ml case",
    unit: "bottle",
    unitsPerCase: 12,
    onHand: 5,
    par: 28,
    cases: 2,
    usual: "Importer",
    offers: [
      { supplier: "Importer", price: 84 },
      { supplier: "Broadline", price: 78.4 },
      { supplier: "Co-op", price: 81.25 },
      { supplier: "Cash & carry", price: 86.5 },
    ],
  },
];

export const bestOffer = (item: OrderItem) => item.offers.reduce((a, b) => (b.price < a.price ? b : a));

export const usualOffer = (item: OrderItem) => item.offers.find((o) => o.supplier === item.usual) ?? item.offers[0];

export const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
