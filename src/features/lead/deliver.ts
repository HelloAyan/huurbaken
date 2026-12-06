import "server-only";
import { env } from "@/config/env";
import type { Locale } from "@/i18n/routing";
import type { Lead } from "./schema";

export type LeadRecord = Omit<Lead, "website"> & {
  reference: string;
  locale: Locale;
  submittedAt: string;
};

const TIMEOUT_MS = 8_000;

/**
 * Sends a lead to every configured channel. Throws if any configured
 * channel fails, so the visitor is told to retry instead of being told
 * their details arrived when they did not.
 */
export async function deliverLead(lead: LeadRecord): Promise<void> {
  const channels: Promise<void>[] = [];

  if (env.LEAD_WEBHOOK_URL) channels.push(postToWebhook(env.LEAD_WEBHOOK_URL, lead));
  if (env.RESEND_API_KEY && env.LEAD_NOTIFY_EMAIL) {
    channels.push(sendNotificationEmail(env.RESEND_API_KEY, env.LEAD_NOTIFY_EMAIL, lead));
  }

  if (channels.length === 0) {
    // Demo mode. Log only non-personal fields.
    console.info("[lead] received (no delivery channel configured)", {
      reference: lead.reference,
      country: lead.country,
      postcode: lead.postcode,
      propertyType: lead.propertyType,
      units: lead.units,
    });
    return;
  }

  await Promise.all(channels);
}

async function postToWebhook(url: string, lead: LeadRecord) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "lead.created", data: lead }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
}

async function sendNotificationEmail(apiKey: string, to: string, lead: LeadRecord) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL,
      to: [to],
      reply_to: lead.email,
      subject: `New lead ${lead.reference}: ${lead.propertyType}, ${lead.postcode} ${lead.country}`,
      text: formatLeadAsText(lead),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
}

export function formatLeadAsText(lead: LeadRecord): string {
  const rows: [string, string | number][] = [
    ["Reference", lead.reference],
    ["Submitted", lead.submittedAt],
    ["Site language", lead.locale],
    ["", ""],
    ["Country", lead.country],
    ["Postcode", lead.postcode],
    ["House number", lead.houseNumber],
    ["Property type", lead.propertyType],
    ["Rental units", lead.units],
    ["Tenancy", lead.tenancy],
    ["", ""],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Preferred contact", lead.preferredContact],
    ["Message", lead.message || "(none)"],
  ];
  return rows.map(([label, value]) => (label ? `${label}: ${value}` : "")).join("\n");
}
