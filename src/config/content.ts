/**
 * Ordered content keys. Copy lives in src/messages/*.json; these lists
 * decide which entries are shown and in which order.
 */

export const PROCESS_STEPS = ["details", "call", "offer", "notary"] as const;

export const PROPERTY_TYPE_ITEMS = [
  "house",
  "apartment",
  "building",
  "mixed",
  "portfolio",
  "renovation",
] as const;
export type PropertyTypeItem = (typeof PROPERTY_TYPE_ITEMS)[number];

export const COMPARISON_ROWS = ["viewings", "tenants", "costs", "time", "condition", "certainty"] as const;

export const SITUATIONS = ["inherited", "retiring", "tenants", "timing", "works"] as const;

export const FAQ_ITEMS = [
  "tenants",
  "price",
  "obligation",
  "costs",
  "speed",
  "problems",
  "partial",
  "tellTenants",
  "where",
  "data",
] as const;
export type FaqItem = (typeof FAQ_ITEMS)[number];

/** The questions shown on the home page. */
export const HOME_FAQ_ITEMS = ["tenants", "price", "costs", "speed"] as const satisfies readonly FaqItem[];

export const REQUIRED_DOCUMENTS = ["rentRoll", "leases", "energy", "service", "deed", "maintenance"] as const;

export const BUYING_CRITERIA = ["location", "rent", "condition", "leases"] as const;
export const NOT_BUYING = ["holiday", "land", "commercial", "abroad"] as const;

export const PRINCIPLES = ["tenants", "price", "contact", "pace"] as const;
export const COMPANY_FACTS = ["founded", "markets", "funding", "focus"] as const;

export const PRIVACY_SECTIONS = [
  "controller",
  "data",
  "purpose",
  "retention",
  "sharing",
  "cookies",
  "rights",
] as const;
