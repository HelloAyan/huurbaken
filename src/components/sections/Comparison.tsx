import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPARISON_ROWS } from "@/config/content";

/**
 * Agent vs. Huurbaken as a real table. Below `md` each row stacks its
 * cells, with the column names repeated through `data-label`.
 */
export function Comparison() {
  const t = useTranslations("home.comparison");
  const agent = t("columns.agent");
  const huurbaken = t("columns.huurbaken");

  return (
    <section aria-labelledby="comparison-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="comparison-title" title={t("title")} lead={t("lead")} />

        <div className="mt-12 overflow-hidden rounded-card border border-line bg-white">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{t("title")}</caption>
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-line">
                <th scope="col" className="w-[22%] px-6 py-5">
                  <span className="sr-only">{t("columns.topic")}</span>
                </th>
                <th scope="col" className="w-[39%] px-6 py-5 font-display text-lg font-semibold text-slate">
                  {agent}
                </th>
                <th
                  scope="col"
                  className="w-[39%] bg-beacon-soft px-6 py-5 font-display text-lg font-semibold"
                >
                  <span className="flex items-center gap-2.5">
                    <LogoMark className="h-6 w-auto" />
                    {huurbaken}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row} className="flex flex-col border-t border-line first:border-t-0 md:table-row">
                  <th
                    scope="row"
                    className="px-5 pt-5 pb-1 font-display text-lg font-semibold md:px-6 md:py-5 md:align-top md:text-base"
                  >
                    {t(`rows.${row}.label`)}
                  </th>
                  <td
                    data-label={agent}
                    className="px-5 pt-2 pb-4 text-slate before:mb-1 before:block before:text-xs before:font-semibold before:text-slate/80 before:content-[attr(data-label)] md:px-6 md:py-5 md:align-top md:before:hidden"
                  >
                    {t(`rows.${row}.agent`)}
                  </td>
                  <td
                    data-label={huurbaken}
                    className="bg-beacon-soft/60 px-5 pt-3 pb-5 font-medium before:mb-1 before:block before:text-xs before:font-semibold before:text-ink/70 before:content-[attr(data-label)] md:bg-beacon-soft md:px-6 md:py-5 md:align-top md:before:hidden"
                  >
                    <span className="flex items-start gap-2">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-canal" strokeWidth={3} />
                      {t(`rows.${row}.huurbaken`)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
