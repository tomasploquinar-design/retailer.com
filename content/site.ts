/**
 * Brand tokens — the single place to set business details.
 */
export const site = {
  name: "Retailer.com",
  wordmark: "Retailer",
  url: "https://retailer.com", // TODO: confirm production domain for canonical + OG URLs
  founderName: "Tomas Ploquin",
  description:
    "The AI platform for independent grocers. Count inventory by voice, then approve the vendor order.",
} as const;

export type Site = typeof site;
