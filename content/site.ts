/**
 * Brand tokens — the single place to set business details.
 */
export const site = {
  name: "Grocer",
  wordmark: "Grocer",
  url: "https://joingrocer.com",
  founderName: "Tomas Ploquin",
  description:
    "The wholesale ordering agent for independent grocers. Compare case prices across distributors like KeHE, UNFI, Faire and Airgoods, and order from all of them in one place.",
} as const;

export type Site = typeof site;
