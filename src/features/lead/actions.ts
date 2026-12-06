"use server";

import { headers } from "next/headers";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { deliverLead } from "./deliver";
import { createRateLimiter } from "./rate-limit";
import { createLeadReference } from "./reference";
import { type LeadErrorCode, type LeadField, leadSchema, normalizePostcode, toFieldErrors } from "./schema";

export type SubmitLeadResult =
  | { ok: true; reference: string }
  | { ok: false; error: "validation"; fieldErrors: Partial<Record<LeadField, LeadErrorCode>> }
  | { ok: false; error: "rateLimited" | "server" };

/** 5 submissions per visitor per 10 minutes. */
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/**
 * Receives the lead form. The input is untrusted: it is validated again
 * with the same schema the client uses.
 */
export async function submitLead(input: unknown, locale: unknown): Promise<SubmitLeadResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "validation", fieldErrors: toFieldErrors(parsed.error) };
  }

  const { website, ...lead } = parsed.data;
  const reference = createLeadReference();

  // Honeypot filled in: answer like a success so bots learn nothing.
  if (website) return { ok: true, reference };

  if (!limiter.take(await clientKey())) {
    return { ok: false, error: "rateLimited" };
  }

  try {
    await deliverLead({
      ...lead,
      postcode: normalizePostcode(lead.country, lead.postcode),
      reference,
      locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
      submittedAt: new Date().toISOString(),
    });
    return { ok: true, reference };
  } catch (error) {
    console.error("[lead] delivery failed", { reference, error });
    return { ok: false, error: "server" };
  }
}
