/**
 * Company details. Huurbaken is a fictional company:
 * every value below is test data.
 */
export const siteConfig = {
  name: "Huurbaken",
  legalName: "Huurbaken GmbH",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.vercel.app").replace(/\/$/, ""),
  foundingYear: 2019,
  contact: {
    email: "contact@huurbaken.example",
    phone: {
      display: "+49 211 000 00 00",
      href: "tel:+492110000000",
    },
    address: {
      street: "Musterstraße 12",
      postalCode: "40213",
      city: "Düsseldorf",
      country: "DE",
    },
    register: "HRB 00000 Amtsgericht Düsseldorf",
  },
  /** Regions where Huurbaken buys property. ISO 3166-1 alpha-2. */
  markets: ["DE", "NL"] as const,
} as const;

export type Market = (typeof siteConfig.markets)[number];
