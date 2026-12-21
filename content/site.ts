/**
 * Brand tokens — the single place to set business details.
 */
export const site = {
  name: "Retailer.com",
  wordmark: "Retailer",
  url: "https://retailer.com", // TODO: confirm production domain for canonical + OG URLs
  founderName: "Tomas Ploquin",
  description: "Stop losing margin to back-office work. Retailer.com builds six agents for independent grocery operations.",
} as const;

export type Site = typeof site;
