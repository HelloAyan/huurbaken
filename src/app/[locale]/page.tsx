import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Comparison } from "@/components/sections/Comparison";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PropertyTypes } from "@/components/sections/PropertyTypes";
import { Situations } from "@/components/sections/Situations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { HOME_FAQ_ITEMS } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "home", "/");
}

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("home");

  return (
    <>
      <Hero />
      <Comparison />

      <section aria-labelledby="process-title" className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading id="process-title" title={t("process.title")} lead={t("process.lead")} />
          <ProcessSteps className="mt-16" />
          <TextLink href="/how-it-works" className="mt-12 inline-block">
            {t("process.link")}
          </TextLink>
        </Container>
      </section>

      <section aria-labelledby="types-title" className="py-20 md:py-28">
        <Container>
          <SectionHeading id="types-title" title={t("types.title")} lead={t("types.lead")} />
          <PropertyTypes className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" />
          <TextLink href="/what-we-buy" className="mt-12 inline-block">
            {t("types.link")}
          </TextLink>
        </Container>
      </section>

      <Situations />

      <section aria-labelledby="faq-title" className="py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <SectionHeading id="faq-title" title={t("faq.title")} />
            <TextLink href="/faq" className="mt-6 inline-block">
              {t("faq.link")}
            </TextLink>
          </div>
          <FaqList items={HOME_FAQ_ITEMS} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
