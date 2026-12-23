/**
 * Sample order used by the hero demo and the price comparison.
 * The distributors are real wholesale channels. The prices are illustrative, and both
 * sections label them as examples.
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
  /** Distributor the store buys from out of habit. */
  usual: string;
  offers: Offer[];
}

export const orderItems: OrderItem[] = [
  {
    id: "olive-oil",
    name: "Olive oil",
    pack: "12 × 500 ml case",
    unit: "bottle",
    unitsPerCase: 12,
    onHand: 5,
    par: 28,
    cases: 2,
    usual: "UNFI",
    offers: [
      { supplier: "KeHE", price: 78.4 },
      { supplier: "UNFI", price: 84 },
      { supplier: "Faire", price: 86.5 },
      { supplier: "Airgoods", price: 81.25 },
    ],
  },
  {
    id: "tortilla-chips",
    name: "Tortilla chips",
    pack: "12 × 11 oz case",
    unit: "bag",
    unitsPerCase: 12,
    onHand: 14,
    par: 84,
    cases: 6,
    usual: "KeHE",
    offers: [
      { supplier: "KeHE", price: 38.9 },
      { supplier: "UNFI", price: 35.4 },
      { supplier: "Faire", price: 41.5 },
      { supplier: "Airgoods", price: 37.25 },
    ],
  },
  {
    id: "chocolate",
    name: "Dark chocolate bars",
    pack: "12 × 3 oz case",
    unit: "bar",
    unitsPerCase: 12,
    onHand: 9,
    par: 56,
    cases: 4,
    usual: "KeHE",
    offers: [
      { supplier: "KeHE", price: 34.8 },
      { supplier: "UNFI", price: 33.6 },
      { supplier: "Faire", price: 30.75 },
      { supplier: "Airgoods", price: 32.4 },
    ],
  },
  {
    id: "hot-sauce",
    name: "Hot sauce",
    pack: "12 × 5 oz case",
    unit: "bottle",
    unitsPerCase: 12,
    onHand: 7,
    par: 42,
    cases: 3,
    usual: "UNFI",
    offers: [
      { supplier: "KeHE", price: 46.2 },
      { supplier: "UNFI", price: 47.6 },
      { supplier: "Faire", price: 44.75 },
      { supplier: "Airgoods", price: 41.85 },
    ],
  },
];

export const bestOffer = (item: OrderItem) => item.offers.reduce((a, b) => (b.price < a.price ? b : a));

export const usualOffer = (item: OrderItem) => item.offers.find((o) => o.supplier === item.usual) ?? item.offers[0];

export const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
