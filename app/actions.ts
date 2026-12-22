"use server";

import { db } from "@/lib/db";
import { reviewFields, validateReview, type ReviewErrors, type ReviewValues } from "@/lib/review-request";

export type ReviewResult = { ok: true } | { ok: false; errors?: ReviewErrors };

/** Saves a store ops review request. Public endpoint: never trust the input. */
export async function requestReview(input: unknown): Promise<ReviewResult> {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  // Hidden field that people never see; bots that fill everything in are dropped quietly.
  if (raw.website) return { ok: true };

  const values = Object.fromEntries(
    reviewFields.map((f) => [f, typeof raw[f] === "string" ? raw[f].trim() : ""]),
  ) as ReviewValues;
  const errors = validateReview(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  try {
    await db().query("insert into review_requests (name, store, locations, phone, email) values ($1, $2, $3, $4, $5)", [
      values.name,
      values.store,
      values.locations,
      values.phone,
      values.email,
    ]);
    return { ok: true };
  } catch (err) {
    // Log the cause only, never the visitor's details.
    console.error("Could not save review request:", err instanceof Error ? err.message : "unknown error");
    return { ok: false };
  }
}
