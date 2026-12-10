/** Tunables for glyph drawing and tracing (no magic numbers in components). */

/** Outline stroke width as a fraction of the glyph's longest side. */
export const GLYPH_STROKE_WIDTH_RATIO = 0.012;
export const GLYPH_FILL_OPACITY = 1;

export const TraceConfig = {
  /** Brush diameter as a fraction of the glyph's longest side (≈ real stroke thickness). */
  brushRatio: 0.06,
  /** Resample spacing for ink points, as a fraction of the brush radius. */
  inkSpacingRatio: 0.6,
  /** Guide glyph opacities. */
  guideOpacity: 0.16,
  guideRevealedOpacity: 0.34,
  /** Penalty weight for ink outside the glyph (0..1). */
  overshootPenalty: 0.6,
  /** Ink counts as "outside" when farther than this many brush radii from the glyph. */
  overshootTolerance: 1.3,
  /** Pressure → width factor range for pen input. */
  pressureMin: 0.55,
  pressureMax: 1.35,
  /** Score thresholds (0..1) for feedback tiers. */
  greatScore: 0.85,
  /** Aspect of the drawing surface (width / height). */
  surfaceAspect: 4 / 3,
  /** Padding of the glyph inside the surface, as a fraction of the shorter side. */
  surfacePadding: 0.14,
} as const;
