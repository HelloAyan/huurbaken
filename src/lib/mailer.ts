import "server-only";
import { createTransport } from "nodemailer";
import { env } from "@/config/env";

/** Give up on a slow SMTP server instead of keeping the visitor waiting. */
const TIMEOUT_MS = 8_000;

/**
 * SMTP transport (Nodemailer), set up from the SMTP_* variables.
 * `null` while SMTP_HOST is empty, which switches email off.
 */
const transporter = env.SMTP_HOST
  ? createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      // Port 465 uses TLS from the start; 587 upgrades with STARTTLS.
      secure: env.SMTP_PORT === 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
      connectionTimeout: TIMEOUT_MS,
      greetingTimeout: TIMEOUT_MS,
      socketTimeout: TIMEOUT_MS,
    })
  : null;

export const isMailConfigured = transporter !== null;

type Mail = { to: string; subject: string; text: string; replyTo?: string };

/**
 * Sends one plain-text email from SMTP_FROM. Throws when SMTP is not
 * configured or the server refuses the message, so the caller decides
 * what a failure means.
 */
export async function sendMail({ to, subject, text, replyTo }: Mail): Promise<void> {
  if (!transporter) throw new Error("Email is not configured: SMTP_HOST is empty");
  await transporter.sendMail({ from: env.SMTP_FROM, to, subject, text, replyTo });
}
