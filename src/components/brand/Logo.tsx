import { brandColors, lockup, mark } from "./geometry";
import { wordmark } from "./wordmark";

type Tone = "dark" | "light";

const toneFill: Record<Tone, string> = {
  /** For light backgrounds. */
  dark: brandColors.dusk,
  /** For dark backgrounds. */
  light: brandColors.plaster,
};

type LogoProps = {
  tone?: Tone;
  className?: string;
  /** Accessible name. Pass an empty string when the logo sits inside a labelled link. */
  title?: string;
};

export function Logo({ tone = "dark", className, title = "Huurbaken" }: LogoProps) {
  const fill = toneFill[tone];
  const decorative = title === "";

  return (
    <svg
      viewBox={`0 0 ${lockup.width} ${lockup.height}`}
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
    >
      <path d={mark.gable} fill={fill} />
      <rect {...mark.window} fill={brandColors.beacon} />
      <path d={wordmark.path} transform={lockup.wordmarkTransform} fill={fill} />
    </svg>
  );
}

export function LogoMark({ tone = "dark", className }: Omit<LogoProps, "title">) {
  return (
    <svg
      viewBox={`0 0 ${mark.width} ${mark.height}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={mark.gable} fill={toneFill[tone]} />
      <rect {...mark.window} fill={brandColors.beacon} />
    </svg>
  );
}
