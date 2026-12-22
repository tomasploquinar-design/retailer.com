/**
 * Brand tokens — the single place to set business details.
 */
export const site = {
  name: "Grocer",
  wordmark: "Grocer",
  url: "https://joingrocer.com",
  founderName: "Tomas Ploquin",
  description:
    "The AI platform for independent grocers. The Ordering Agent drafts vendor reorders from par levels so you stop over-ordering, running out, or placing orders by hand.",
} as const;

export type Site = typeof site;
