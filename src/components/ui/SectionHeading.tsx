import { clsx } from "clsx";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Use on dark (dusk) sections. */
  inverse?: boolean;
  className?: string;
};

/** h2 + optional lead paragraph, left aligned with a readable measure. */
export function SectionHeading({ id, title, lead, inverse, className }: SectionHeadingProps) {
  return (
    <div className={clsx("max-w-[40rem]", className)}>
      <h2 id={id} className={clsx("text-display-md", inverse ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {lead ? (
        <p className={clsx("mt-4 text-lead", inverse ? "text-white/75" : "text-slate")}>{lead}</p>
      ) : null}
    </div>
  );
}
