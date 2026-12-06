import { clsx } from "clsx";
import { FACADE_HEIGHT, FACADE_WIDTH, buildFacade } from "./facade";

const facade = buildFacade();

const toneClass = { a: "fill-dusk-soft", b: "fill-dusk-mid" } as const;

/** Delay before the first window lights up, and the stagger between windows. */
const START_MS = 350;
const STAGGER_MS = 45;

type FacadeIllustrationProps = {
  className?: string;
  /** Light the windows one by one on first paint. Respects reduced motion. */
  animate?: boolean;
};

/**
 * Decorative street of rented town houses. Rendered on the server; the
 * window animation is pure CSS, so it costs no client JavaScript.
 */
export function FacadeIllustration({ className, animate = true }: FacadeIllustrationProps) {
  return (
    <svg
      viewBox={`0 0 ${FACADE_WIDTH} ${FACADE_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      className={clsx("block", className)}
      aria-hidden="true"
      focusable="false"
    >
      {facade.buildings.map((building, i) => (
        <path key={i} d={building.d} className={toneClass[building.tone]} />
      ))}
      {facade.cornices.map((c, i) => (
        <rect key={i} {...c} className="fill-dusk-line" />
      ))}
      {facade.doors.map((d, i) => (
        <rect key={i} {...d} rx={1.5} className="fill-dusk-deep" />
      ))}
      {facade.windows.map(({ lit, order, ...rect }, i) => (
        <rect
          key={i}
          {...rect}
          className={clsx(lit ? "fill-beacon" : "fill-dusk-deep", lit && animate && "animate-light-on")}
          style={lit && animate ? { animationDelay: `${START_MS + order * STAGGER_MS}ms` } : undefined}
        />
      ))}
      <path d={facade.mullions} className="stroke-dusk-soft" strokeWidth={1.6} fill="none" />
    </svg>
  );
}
