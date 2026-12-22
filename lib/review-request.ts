import { demoForm } from "@/content/home";

export const reviewFields = ["name", "store", "locations", "phone", "email"] as const;
export type ReviewField = (typeof reviewFields)[number];
export type ReviewValues = Record<ReviewField, string>;
export type ReviewErrors = Partial<Record<ReviewField, string>>;

export const MAX_LENGTH = 200;

/** Shared by the form (instant feedback) and the server action (the real check). */
export function validateReview(v: ReviewValues): ReviewErrors {
  const e: ReviewErrors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.store.trim()) e.store = "Please enter your store name.";
  if (!demoForm.locations.includes(v.locations)) e.locations = "Please choose how many locations you have.";
  if (v.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a phone number with area code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  for (const f of reviewFields) {
    if (v[f].length > MAX_LENGTH) e[f] = `Please keep this under ${MAX_LENGTH} characters.`;
  }
  return e;
}
