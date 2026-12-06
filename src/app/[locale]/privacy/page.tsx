import { Info } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PRIVACY_SECTIONS } from "@/config/content";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "privacy", "/privacy");
}

export default function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("privacy");
  const email = siteConfig.contact.email;

  return (
    <>
      <PageHeader title={t("title")} lead={t("updated")} />

      <Container className="max-w-[48rem] py-16 md:py-24">
        <p className="flex items-start gap-3 rounded-card border border-beacon/60 bg-beacon-soft px-5 py-4">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0" />
          {t("demoNote")}
        </p>

        <div className="mt-12 space-y-10">
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section} aria-labelledby={`privacy-${section}`}>
              <h2 id={`privacy-${section}`} className="text-display-sm">
                {t(`sections.${section}.title`)}
              </h2>
              <p className="mt-3 text-slate">{t(`sections.${section}.body`, { email })}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
