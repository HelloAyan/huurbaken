import { z } from "zod";

/**
 * Lead form schema, shared by the client (instant feedback) and the
 * server action (the actual gate). Messages are error *codes*, not
 * text: the form translates them via `leadForm.errors.<code>`.
 */

export const COUNTRIES = ["NL", "DE"] as const;
export const PROPERTY_TYPES = ["house", "apartment", "building", "mixed", "portfolio"] as const;
export const TENANCY_STATUSES = ["full", "partial", "vacant"] as const;
export const CONTACT_METHODS = ["phone", "email"] as const;

export const LEAD_ERROR_CODES = [
  "required",
  "choice",
  "postcodeNL",
  "postcodeDE",
  "houseNumber",
  "units",
  "name",
  "email",
  "phone",
  "tooLong",
  "consent",
] as const;
export type LeadErrorCode = (typeof LEAD_ERROR_CODES)[number];

export const isLeadErrorCode = (value: unknown): value is LeadErrorCode =>
  typeof value === "string" && (LEAD_ERROR_CODES as readonly string[]).includes(value);

export const POSTCODE_PATTERNS = {
  /** 4 digits (no leading zero), optional space, 2 letters: 1234 AB */
  NL: /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/,
  /** 5 digits: 40213 */
  DE: /^[0-9]{5}$/,
} as const satisfies Record<(typeof COUNTRIES)[number], RegExp>;

const requiredText = (max: number, maxCode: LeadErrorCode = "tooLong") =>
  z.string({ error: "required" }).trim().min(1, "required").max(max, maxCode);

/** Step 1: the property. */
export const propertyShape = {
  country: z.enum(COUNTRIES, { error: "choice" }),
  postcode: requiredText(10, "required"),
  houseNumber: requiredText(12, "houseNumber").regex(/^[0-9]{1,5}[ -]?[a-zA-Z0-9]{0,4}$/, "houseNumber"),
  propertyType: z.enum(PROPERTY_TYPES, { error: "choice" }),
  units: z.number({ error: "units" }).int("units").min(1, "units").max(1000, "units"),
  tenancy: z.enum(TENANCY_STATUSES, { error: "choice" }),
};

/** Step 2: the owner. */
export const contactShape = {
  name: requiredText(100).min(2, "name"),
  email: requiredText(254, "email").pipe(z.email({ error: "email" })),
  phone: requiredText(24, "phone")
    .regex(/^\+?[0-9\s\-().\/]+$/, "phone")
    .refine((value) => value.replace(/\D/g, "").length >= 8, "phone"),
  preferredContact: z.enum(CONTACT_METHODS, { error: "choice" }),
  message: z.string().trim().max(1000, "tooLong"),
  consent: z.boolean().refine((value) => value, "consent"),
  /** Honeypot. Invisible to people; bots tend to fill it in. */
  website: z.string().optional(),
};

export type PropertyField = keyof typeof propertyShape;
export type ContactField = keyof typeof contactShape;
export type LeadField = PropertyField | ContactField;

export const PROPERTY_FIELDS = Object.keys(propertyShape) as PropertyField[];

/**
 * Country-specific postcode check. `when` makes it run as soon as
 * country and postcode are filled in, even while other fields (for
 * example the contact step) are still invalid.
 */
function hasCountryAndPostcode({ value }: { value: unknown }) {
  const v = value as { country?: unknown; postcode?: unknown } | undefined;
  return (
    typeof v?.postcode === "string" &&
    v.postcode.trim().length > 0 &&
    (COUNTRIES as readonly unknown[]).includes(v.country)
  );
}

export const leadSchema = z
  .object({ ...propertyShape, ...contactShape })
  .refine((lead) => lead.country !== "NL" || POSTCODE_PATTERNS.NL.test(lead.postcode), {
    path: ["postcode"],
    message: "postcodeNL",
    when: hasCountryAndPostcode,
  })
  .refine((lead) => lead.country !== "DE" || POSTCODE_PATTERNS.DE.test(lead.postcode), {
    path: ["postcode"],
    message: "postcodeDE",
    when: hasCountryAndPostcode,
  });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** First error code per field, ready to send back to the client. */
export function toFieldErrors(error: z.ZodError): Partial<Record<LeadField, LeadErrorCode>> {
  const result: Partial<Record<LeadField, LeadErrorCode>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as LeadField | undefined;
    if (field && !result[field]) {
      result[field] = isLeadErrorCode(issue.message) ? issue.message : "required";
    }
  }
  return result;
}

/** Canonical postcode format: `1234 AB` for NL, digits only for DE. */
export function normalizePostcode(country: Lead["country"], postcode: string) {
  const compact = postcode.replace(/\s+/g, "").toUpperCase();
  return country === "NL" ? `${compact.slice(0, 4)} ${compact.slice(4)}` : compact;
}
