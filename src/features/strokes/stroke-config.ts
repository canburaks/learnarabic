/** Tunables for the handwriting stroke player (font units = glyph frame units). */

export const PlaybackConfig = {
  /** Ink speed while drawing, font units per second at 1×. */
  inkSpeed: 520,
  /** Pen speed while travelling in the air between strokes. */
  airSpeed: 900,
  /** Minimum draw time for a body/mark stroke (s). */
  minDraw: 0.45,
  /** Time to tap a dot (s). */
  dotDraw: 0.28,
  /** Pen rising off the paper (s). */
  lift: 0.22,
  /** Pen landing on the paper (s). */
  land: 0.22,
  /** Minimum air travel time (s). */
  minTravel: 0.25,
  /** Extra pause before a stroke written after the whole word (s). */
  delayedPause: 0.5,
  /** Pen approaching the first start point (s). */
  approach: 0.45,
  /** Pen leaving after the last stroke (s). */
  leave: 0.4,
  /** Available playback speeds. */
  speeds: [0.5, 1] as const,
} as const;

export const DrawingConfig = {
  /** Monoline ink width (ballpoint-like), font units. */
  inkWidth: 34,
  /** Width of a dot stroke (short and thick). */
  dotWidth: 64,
  /** Frame padding around the glyph, font units. */
  padding: 90,
  /** Minimum frame width/height so the pen keeps a constant size. */
  minWidth: 760,
  minHeight: 700,
  /** Baseline (font frame). */
  baseline: 1000,
  /** Pen geometry. */
  penLength: 360,
  penWidth: 30,
  /** Barrel angle from the tip, degrees clockwise from "right" (screen). */
  penAngleRight: 52,
  penAngleLeft: 128,
  /** How far the pen rises (screen offset) when lifted. */
  liftOffset: 34,
  /** Numbered start marker radius. */
  markerRadius: 26,
} as const;

export const NarrationConfig = {
  /** Resampling count per stroke for direction analysis. */
  samples: 48,
  /** Runs shorter than this share of the stroke are folded into neighbours. */
  minRunShare: 0.14,
  /** Ignore moves shorter than this (font units). */
  minMoveLength: 40,
  maxMoves: 4,
  /** Loop detection. */
  loopMinShare: 0.2,
  loopMinArc: 140,
  loopCloseDistance: 26,
  /** Minimum enclosed area relative to arc² (a circle has ≈ 0.08, a retrace ≈ 0). */
  loopMinRoundness: 0.02,
  /** A reversed move whose middle lies this close to the previous move is a retrace. */
  retraceDistance: 30,
  /** Vertical zones relative to the baseline (font units). */
  highAbove: 200,
  lineAbove: 45,
  lineBelow: 60,
} as const;
