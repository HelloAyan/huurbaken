import { clsx } from "clsx";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

export const textLinkStyles =
  "font-semibold text-canal underline decoration-canal/35 decoration-2 underline-offset-4 " +
  "transition-colors hover:decoration-canal";

/** Inline, locale-aware text link. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={clsx(textLinkStyles, className)} {...props} />;
}
