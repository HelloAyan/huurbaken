import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { PROCESS_STEPS } from "@/config/content";

type ProcessStepsProps = {
  /** `row`: four columns on desktop. `column`: a vertical timeline. */
  layout?: "row" | "column";
  /** Show only some steps, e.g. what happens after the form. */
  steps?: readonly (typeof PROCESS_STEPS)[number][];
  className?: string;
};

/** The sale as a numbered sequence. Numbering is meaningful: the order is fixed. */
export function ProcessSteps({ layout = "row", steps = PROCESS_STEPS, className }: ProcessStepsProps) {
  const t = useTranslations("process.steps");
  const isRow = layout === "row";

  return (
    <ol
      className={clsx(
        isRow ? "grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" : "relative space-y-10",
        className,
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step}
          className={clsx(
            "relative",
            isRow ? "border-t-2 border-dusk pt-9" : "pl-14",
            // Vertical connector between markers.
            !isRow &&
              index < steps.length - 1 &&
              "before:absolute before:top-11 before:bottom-[-2.5rem] before:left-[1.1875rem] before:w-0.5 before:bg-line",
          )}
        >
          <span
            aria-hidden
            className={clsx(
              "absolute flex size-10 items-center justify-center rounded-full bg-dusk font-display text-lg font-semibold text-white",
              isRow ? "-top-5 left-0" : "top-0 left-0",
            )}
          >
            {index + 1}
          </span>
          <p className="text-sm font-semibold text-canal">{t(`${step}.timing`)}</p>
          <h3 className="mt-1.5 text-display-sm">{t(`${step}.title`)}</h3>
          <p className="mt-2 text-slate">{t(`${step}.body`)}</p>
        </li>
      ))}
    </ol>
  );
}
