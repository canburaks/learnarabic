import { LearningConfig } from "@/config/learning";
import { TraceConfig } from "@/features/glyph/glyph-config";
import type { Box } from "@/lib/glyph/outline-geometry";

export interface InkPoint {
  x: number;
  y: number;
  /** Pointer pressure factor (1 for mouse/touch). */
  w: number;
}
export type InkStroke = InkPoint[];

export interface TraceScore {
  /** Share of the glyph interior the learner covered (0..1). */
  coverage: number;
  /** Share of ink that landed far outside the glyph (0..1). */
  overshoot: number;
  /** Coverage reduced by the overshoot penalty (0..1). */
  score: number;
  /** Interior sample points the learner missed (font units). */
  missed: Array<{ x: number; y: number }>;
  /** Half the spacing between samples (font units) — for drawing the misses. */
  cell: number;
}

const dist2 = (ax: number, ay: number, bx: number, by: number) => (ax - bx) ** 2 + (ay - by) ** 2;

/** Resamples strokes so consecutive points are at most `spacing` apart. */
const resample = (strokes: readonly InkStroke[], spacing: number): Array<{ x: number; y: number }> => {
  const out: Array<{ x: number; y: number }> = [];
  for (const stroke of strokes) {
    stroke.forEach((p, i) => {
      if (i === 0) {
        out.push({ x: p.x, y: p.y });
        return;
      }
      const prev = stroke[i - 1];
      const steps = Math.max(1, Math.ceil(Math.sqrt(dist2(prev.x, prev.y, p.x, p.y)) / spacing));
      for (let s = 1; s <= steps; s += 1) {
        const f = s / steps;
        out.push({ x: prev.x + (p.x - prev.x) * f, y: prev.y + (p.y - prev.y) * f });
      }
    });
  }
  return out;
};

const nearestWithin = (
  x: number,
  y: number,
  points: ReadonlyArray<{ x: number; y: number }>,
  radius: number,
): boolean => {
  const limit = radius * radius;
  return points.some((p) => dist2(x, y, p.x, p.y) <= limit);
};

/**
 * Scores a trace against the glyph outline.
 *
 * 1. Sample the glyph interior on a grid (Path2D + isPointInPath).
 * 2. coverage = interior samples within one brush radius of the learner's ink.
 * 3. overshoot = ink points that are neither inside the glyph nor near any interior sample.
 */
export const scoreTrace = (d: string, box: Box, strokes: readonly InkStroke[], brushRadius: number): TraceScore => {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx || strokes.length === 0) return { coverage: 0, overshoot: 0, score: 0, missed: [], cell: 0 };
  const path = new Path2D(d);
  const grid = LearningConfig.traceSampleGrid;
  const cellX = box.width / grid;
  const cellY = box.height / grid;

  const interior: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < grid; i += 1) {
    for (let j = 0; j < grid; j += 1) {
      const x = box.x + (i + 0.5) * cellX;
      const y = box.y + (j + 0.5) * cellY;
      if (ctx.isPointInPath(path, x, y)) interior.push({ x, y });
    }
  }

  const ink = resample(strokes, brushRadius * TraceConfig.inkSpacingRatio);
  const missed = interior.filter((p) => !nearestWithin(p.x, p.y, ink, brushRadius));
  const coverage = interior.length > 0 ? 1 - missed.length / interior.length : 0;

  const outside = ink.filter(
    (p) =>
      !ctx.isPointInPath(path, p.x, p.y) &&
      !nearestWithin(p.x, p.y, interior, brushRadius * TraceConfig.overshootTolerance),
  ).length;
  const overshoot = ink.length > 0 ? outside / ink.length : 0;
  const score = Math.max(0, Math.min(1, coverage * (1 - TraceConfig.overshootPenalty * overshoot)));
  return { coverage, overshoot, score, missed, cell: Math.min(cellX, cellY) / 2 };
};
