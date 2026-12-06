import "server-only";
import { z } from "zod";

/**
 * Server-side environment, validated once at start-up.
 * Every delivery channel is optional: without any of them, leads are
 * logged (without personal data) so the site works out of the box.
 */
const schema = z.object({
  LEAD_WEBHOOK_URL: z.url().optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  LEAD_NOTIFY_EMAIL: z.email().optional(),
  LEAD_FROM_EMAIL: z.string().min(3).default("Huurbaken <onboarding@resend.dev>"),
});

const blankToUndefined = (value: string | undefined) => (value?.trim() ? value.trim() : undefined);

export const env = schema.parse({
  LEAD_WEBHOOK_URL: blankToUndefined(process.env.LEAD_WEBHOOK_URL),
  RESEND_API_KEY: blankToUndefined(process.env.RESEND_API_KEY),
  LEAD_NOTIFY_EMAIL: blankToUndefined(process.env.LEAD_NOTIFY_EMAIL),
  LEAD_FROM_EMAIL: blankToUndefined(process.env.LEAD_FROM_EMAIL),
});
