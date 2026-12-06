import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { FacadeIllustration } from "@/components/illustrations/FacadeIllustration";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/features/lead/components/LeadForm";

const POINTS = ["offer", "fees", "tenants"] as const;

/**
 * Home hero: the promise on the left, step 1 of the lead form on the
 * right, and the street of lit windows underneath. The form card
 * overlaps the street on large screens so both fit the first screen.
 */
export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section data-surface="dark" aria-labelledby="hero-title" className="relative bg-dusk text-white">
      <Container className="relative z-10 grid gap-10 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-14 lg:pt-16 xl:gap-20">
        <div className="lg:pt-4 lg:pb-16">
          <h1 id="hero-title" className="max-w-[18ch] text-display-xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lead text-white/80">{t("lead")}</p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/90">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-beacon" strokeWidth={2.5} />
                {t(`points.${point}`)}
              </li>
            ))}
          </ul>
        </div>

        <div
          data-surface="light"
          className="rounded-card bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgb(8_20_28/0.6)] sm:p-8 lg:-mb-44 lg:self-start"
        >
          <LeadForm variant="hero" />
        </div>
      </Container>

      <FacadeIllustration className="mt-10 h-[clamp(140px,24vw,300px)] w-full lg:mt-0" />
    </section>
  );
}
