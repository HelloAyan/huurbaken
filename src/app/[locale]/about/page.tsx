import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY_FACTS, PRINCIPLES } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "about", "/about");
}

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("about");

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />

      <section className="py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div className="max-w-[40rem]">
            <h2 className="text-display-md">{t("story.title")}</h2>
            <p className="mt-6 text-lg">{t("story.p1")}</p>
            <p className="mt-5 text-lg">{t("story.p2")}</p>
          </div>

          <aside className="self-start rounded-card bg-dusk p-8 text-white" data-surface="dark">
            <LogoMark tone="light" className="h-14 w-auto" />
            <h2 className="mt-6 text-display-sm">{t("name.title")}</h2>
            <p className="mt-3 text-white/80">{t("name.body")}</p>
          </aside>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="bg-white py-20 md:py-28">
        <Container>
          <h2 id="principles-title" className="max-w-[40rem] text-display-md">
            {t("principles.title")}
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <li key={item} className="border-t border-line pt-6">
                <h3 className="text-display-sm">{t(`principles.items.${item}.title`)}</h3>
                <p className="mt-2 max-w-[34rem] text-slate">{t(`principles.items.${item}.body`)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="facts-title" className="py-20 md:py-28">
        <Container>
          <h2 id="facts-title" className="text-display-md">
            {t("facts.title")}
          </h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_FACTS.map((item) => (
              <div key={item} className="bg-white p-6">
                <dt className="text-sm font-semibold text-slate">{t(`facts.items.${item}.label`)}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold">
                  {t(`facts.items.${item}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
