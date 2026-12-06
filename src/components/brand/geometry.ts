/**
 * Huurbaken brand geometry. Pure data, no imports, so the same values
 * drive the React logo and the asset build script
 * (scripts/brand/build-assets.mjs).
 *
 * The mark is a Dutch stepped gable (trapgevel), a shape found from
 * Amsterdam to the Hanseatic towns of northern Germany. Its single lit
 * window is the "baken": the beacon an owner can steer by, and a sign
 * that the home stays lived in.
 */

export const brandColors = {
  dusk: "#1D3646",
  beacon: "#F2B33D",
  ink: "#14232B",
  plaster: "#F2F4F3",
  canal: "#2E6E73",
  slate: "#56676F",
  white: "#FFFFFF",
} as const;

/** Mark in a 32 × 38 box. */
export const mark = {
  width: 32,
  height: 38,
  gable: "M0 38V15H4V10H8V5H12V0H20V5H24V10H28V15H32V38Z",
  window: { x: 13.25, y: 4.5, width: 5.5, height: 7.5 },
} as const;

/** Horizontal lockup: mark + outlined wordmark sharing one baseline. */
export const lockup = {
  width: 211,
  height: 39,
  wordmarkTransform: "translate(41.14 38) scale(0.82)",
} as const;
