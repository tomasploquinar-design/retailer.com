/**
 * Brand tokens — the single place to set business details.
 */
export const site = {
  name: "Retailer.com",
  wordmark: "Retailer",
  url: "https://retailer.com", // TODO: confirm production domain for canonical + OG URLs
  founderName: "Tomas Ploquin",
  founderTitle: "Founder",
  founderBackground: "Previously at Airgoods",
  price: "$199",
  year: "2026",
  description:
    "Retailer.com builds AI agents that help independent grocers compare supplier prices, place orders, catch invoice errors, manage inventory, and handle payroll and lease work.",
} as const;

export type Site = typeof site;
