import { defineRouting } from "next-intl/routing";

export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];

/**
 * Single source of truth for locales and localized URL slugs.
 * Folder names in `src/app/[locale]` use the English keys below;
 * the proxy rewrites the Dutch slugs to them.
 */
export const routing = defineRouting({
  locales,
  defaultLocale: "nl",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/how-it-works": { nl: "/hoe-het-werkt", en: "/how-it-works" },
    "/what-we-buy": { nl: "/wat-wij-kopen", en: "/what-we-buy" },
    "/about": { nl: "/over-ons", en: "/about" },
    "/faq": { nl: "/veelgestelde-vragen", en: "/faq" },
    "/sell": { nl: "/verkopen", en: "/sell" },
    "/privacy": { nl: "/privacy", en: "/privacy" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;

export const localeLabels: Record<Locale, { short: string; name: string }> = {
  nl: { short: "NL", name: "Nederlands" },
  en: { short: "EN", name: "English" },
};

/** BCP 47 tags used for <html lang>, hreflang and Open Graph. */
export const localeTags: Record<Locale, { lang: string; og: string }> = {
  nl: { lang: "nl", og: "nl_NL" },
  en: { lang: "en", og: "en_GB" },
};
