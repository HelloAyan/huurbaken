import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, localizedPath } from "./seo";

const { contact } = siteConfig;

export function organizationSchema(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: absoluteUrl(localizedPath(locale, "/")),
    logo: `${siteConfig.url}/assets/images/logo/huurbaken-logo.svg`,
    description,
    foundingDate: String(siteConfig.foundingYear),
    email: contact.email,
    telephone: contact.phone.href.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.city,
      addressCountry: contact.address.country,
    },
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Netherlands" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: contact.phone.href.replace("tel:", ""),
      availableLanguage: ["nl", "en", "de"],
    },
  };
}

export function faqSchema(entries: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
