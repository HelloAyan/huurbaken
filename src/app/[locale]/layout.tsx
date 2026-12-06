import "@fontsource-variable/funnel-display/wght.css";
import "@fontsource-variable/funnel-sans/wght.css";
import "../globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MAIN_CONTENT_ID, SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { brandColors } from "@/components/brand/geometry";
import { siteConfig } from "@/config/site";
import { localeTags, routing } from "@/i18n/routing";
import { ogImage } from "@/lib/seo";
import { organizationSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: brandColors.dusk,
  colorScheme: "light",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(siteConfig.url),
    title: { template: `%s | ${siteConfig.name}`, default: siteConfig.name },
    description: t("home.description"),
    applicationName: siteConfig.name,
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false, address: false, email: false },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: localeTags[locale].og,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", images: [ogImage.url] },
  };
}

/** Only the namespaces client components need are sent to the browser. */
const CLIENT_NAMESPACES = ["common", "leadForm"] as const;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Enables static rendering for every page below this layout.
  setRequestLocale(locale);

  const messages = await getMessages();
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));
  const t = await getTranslations({ locale, namespace: "meta" });

  return (
    <html lang={localeTags[locale].lang}>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider messages={clientMessages}>
          <SkipLink />
          <SiteHeader />
          <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
        <JsonLd data={organizationSchema(locale, t("home.description"))} />
      </body>
    </html>
  );
}
