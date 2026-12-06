import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

/** Keeps a phone number on one line. */
const nbsp = (text: string) => text.replaceAll(" ", "\u00a0");

/** Closing call to action used at the end of most pages. */
export function CtaBand() {
  const t = useTranslations();
  const { phone } = siteConfig.contact;

  return (
    <section data-surface="dark" aria-labelledby="cta-title" className="bg-dusk text-white">
      <Container className="grid gap-8 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div className="max-w-[38rem]">
          <h2 id="cta-title" className="text-display-md">
            {t("home.cta.title")}
          </h2>
          <p className="mt-4 text-lead text-white/75">{t("home.cta.lead")}</p>
        </div>
        <div className="flex flex-col items-start gap-4">
          <ButtonLink href="/sell" size="lg">
            {t("common.getOffer")}
          </ButtonLink>
          <a href={phone.href} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Phone aria-hidden className="size-4" />
            {t("home.cta.phone", { phone: nbsp(phone.display) })}
          </a>
        </div>
      </Container>
    </section>
  );
}
