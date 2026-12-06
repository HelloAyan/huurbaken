import "server-only";
import { z } from "zod";

/**
 * Server-side environment, validated once at start-up.
 * Every delivery channel is optional: without any of them, leads are
 * logged (without personal data) so the site works out of the box.
 */
const schema = z.object({
  LEAD_WEBHOOK_URL: z.url().optional(),
  LEAD_NOTIFY_EMAIL: z.email().optional(),

  // Outgoing email through any SMTP server (Nodemailer). Email is off
  // while SMTP_HOST is empty.
  SMTP_HOST: z.string().min(1).optional(),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_USER: z.string().min(1).optional(),
  SMTP_PASS: z.string().min(1).optional(),
  SMTP_FROM: z.string().min(3).default("Huurbaken <no-reply@huurbaken.example>"),
});

const blankToUndefined = (value: string | undefined) => (value?.trim() ? value.trim() : undefined);

export const env = schema.parse({
  LEAD_WEBHOOK_URL: blankToUndefined(process.env.LEAD_WEBHOOK_URL),
  LEAD_NOTIFY_EMAIL: blankToUndefined(process.env.LEAD_NOTIFY_EMAIL),
  SMTP_HOST: blankToUndefined(process.env.SMTP_HOST),
  SMTP_PORT: blankToUndefined(process.env.SMTP_PORT),
  SMTP_USER: blankToUndefined(process.env.SMTP_USER),
  SMTP_PASS: blankToUndefined(process.env.SMTP_PASS),
  SMTP_FROM: blankToUndefined(process.env.SMTP_FROM),
});
