import { clsx } from "clsx";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary" | "inverse";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold leading-none " +
  "transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  /** The beacon: the one action we want people to take. */
  primary: "bg-beacon text-ink hover:bg-beacon-hover",
  /** Outline button for light surfaces. */
  secondary: "border border-ink/25 text-ink hover:border-ink/50 hover:bg-ink/5",
  /** Outline button for dark surfaces. */
  inverse: "border border-white/35 text-white hover:border-white/70 hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-base",
  lg: "h-13 px-6 text-[1.0625rem]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return clsx(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}
