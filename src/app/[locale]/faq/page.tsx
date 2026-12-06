import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FAQ_ITEMS } from "@/config/content";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "faq", "/faq");
}

/** Strips the rich-text tags used for in-text links. */
const plain = (text: string) => text.replace(/<\/?[a-z]+>/g, "");

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("faq");

  const schema = faqSchema(
    FAQ_ITEMS.map((item) => ({
      question: t(`items.${item}.q`),
      answer: plain(t.raw(`items.${item}.a`) as string),
    })),
  );

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead", { phone: siteConfig.contact.phone.display })} />

      <section className="py-16 md:py-24">
        <Container className="max-w-[52rem]">
          <FaqList />
        </Container>
      </section>

      <CtaBand />
      <JsonLd data={schema} />
    </>
  );
}
