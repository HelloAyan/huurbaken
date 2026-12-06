import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PropertyTypes } from "@/components/sections/PropertyTypes";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { BUYING_CRITERIA, NOT_BUYING } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/what-we-buy">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "whatWeBuy", "/what-we-buy");
}

export default function WhatWeBuyPage({ params }: PageProps<"/[locale]/what-we-buy">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  return (
    <>
      <PageHeader title={t("whatWeBuy.title")} lead={t("whatWeBuy.lead")} />

      <section className="py-20 md:py-28">
        <Container>
          <PropertyTypes />
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container className="grid gap-14 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-display-md">{t("whatWeBuy.criteria.title")}</h2>
            <ul className="mt-8 space-y-4">
              {BUYING_CRITERIA.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-canal" strokeWidth={2.5} />
                  {t(`whatWeBuy.criteria.items.${item}`)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-display-md">{t("whatWeBuy.notBuy.title")}</h2>
            <ul className="mt-8 space-y-4">
              {NOT_BUYING.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate">
                  <Minus aria-hidden className="mt-1 size-5 shrink-0" strokeWidth={2.5} />
                  {t(`whatWeBuy.notBuy.items.${item}`)}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-white p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-[36rem]">
              <h2 className="text-display-sm">{t("whatWeBuy.unsure.title")}</h2>
              <p className="mt-2 text-slate">{t("whatWeBuy.unsure.body")}</p>
            </div>
            <ButtonLink href="/sell" size="lg">
              {t("common.getOffer")}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
