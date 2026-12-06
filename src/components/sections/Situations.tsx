import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITUATIONS } from "@/config/content";

/** Recognisable reasons to sell, written from the owner's side. */
export function Situations() {
  const t = useTranslations("home.situations");

  return (
    <section aria-labelledby="situations-title" className="bg-white py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="situations-title" title={t("title")} lead={t("lead")} />
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {SITUATIONS.map((item) => (
            <li key={item} className="py-6">
              <h3 className="text-display-sm">{t(`items.${item}.title`)}</h3>
              <p className="mt-2 max-w-[38rem] text-slate">{t(`items.${item}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
