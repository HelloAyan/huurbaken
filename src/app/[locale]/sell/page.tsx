import { Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/features/lead/components/LeadForm";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/sell">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "sell", "/sell");
}

/** The conversion page: the full lead form plus what happens afterwards. */
export default function SellPage({ params }: PageProps<"/[locale]/sell">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("sell");
  const { phone, email } = siteConfig.contact;

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />

      <Container className="grid gap-14 pb-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div
          data-surface="light"
          className="-mt-10 self-start rounded-card bg-white p-6 shadow-[0_30px_60px_-34px_rgb(8_20_28/0.45)] sm:p-10 md:-mt-14"
        >
          <LeadForm variant="page" />
        </div>

        <aside className="space-y-12 lg:pt-14">
          <div>
            <h2 className="text-display-sm">{t("next.title")}</h2>
            <ProcessSteps layout="column" steps={["call", "offer", "notary"]} className="mt-8" />
          </div>

          <div className="border-t border-line pt-8">
            <h2 className="text-display-sm">{t("contact.title")}</h2>
            <p className="mt-2 text-slate">{t("contact.body")}</p>
            <ul className="mt-4 space-y-2 font-semibold">
              <li>
                <a href={phone.href} className="inline-flex items-center gap-2.5 text-canal hover:underline">
                  <Phone aria-hidden className="size-4" />
                  {phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 text-canal hover:underline"
                >
                  <Mail aria-hidden className="size-4" />
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </Container>
    </>
  );
}
