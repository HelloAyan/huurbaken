import { FileText } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REQUIRED_DOCUMENTS } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-it-works">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "howItWorks", "/how-it-works");
}

export default function HowItWorksPage({ params }: PageProps<"/[locale]/how-it-works">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("howItWorks");

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />

      <section className="py-20 md:py-28">
        <Container className="grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <ProcessSteps layout="column" />

          <div className="space-y-12">
            <div>
              <h2 className="text-display-sm">{t("costs.title")}</h2>
              <p className="mt-3 text-slate">{t("costs.body")}</p>
            </div>
            <div>
              <h2 className="text-display-sm">{t("tenants.title")}</h2>
              <p className="mt-3 text-slate">{t("tenants.body")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="documents-title" className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading id="documents-title" title={t("documents.title")} lead={t("documents.lead")} />
          <ul className="mt-12 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {REQUIRED_DOCUMENTS.map((doc) => (
              <li key={doc} className="flex items-start gap-3 border-t border-line pt-4">
                <FileText aria-hidden className="mt-0.5 size-5 shrink-0 text-canal" strokeWidth={1.75} />
                {t(`documents.items.${doc}`)}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
