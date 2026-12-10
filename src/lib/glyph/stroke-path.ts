/**
 * Geometry for handwriting stroke centrelines (see `LetterStroke.d`).
 * Paths use only absolute M / L / C commands, in the glyph frame
 * (font units, y down, baseline at y = 1000).
 */

export type Point = readonly [number, number];

/** Samples per cubic segment when flattening. */
const CUBIC_SAMPLES = 16;

/** Flattens an M/L/C path into a polyline (first point = stroke start). */
export const samplePath = (d: string, samplesPerCurve = CUBIC_SAMPLES): Point[] => {
  const tokens = d.match(/[MLC]|-?\d+(?:\.\d+)?/g) ?? [];
  const pts: Point[] = [];
  let i = 0;
  let cmd = "";
  let x = 0;
  let y = 0;
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[MLC]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M" || cmd === "L") {
      x = num();
      y = num();
      pts.push([x, y]);
    } else if (cmd === "C") {
      const [x1, y1, x2, y2, x3, y3] = [num(), num(), num(), num(), num(), num()];
      for (let k = 1; k <= samplesPerCurve; k++) {
        const t = k / samplesPerCurve;
        const u = 1 - t;
        pts.push([
          u ** 3 * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
          u ** 3 * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3,
        ]);
      }
      x = x3;
      y = y3;
    } else break;
  }
  return pts;
};

/** A polyline with cumulative arc lengths, for constant-speed playback. */
export interface Polyline {
  points: Point[];
  /** cumulative[i] = arc length from points[0] to points[i]. */
  cumulative: number[];
  length: number;
}

export const toPolyline = (points: Point[]): Polyline => {
  const cumulative = [0];
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    cumulative.push(cumulative[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  return { points, cumulative, length: cumulative[cumulative.length - 1] ?? 0 };
};

/** Point and heading (radians, screen frame) at fraction f ∈ [0, 1] of the arc length. */
export const pointAt = (line: Polyline, f: number): { x: number; y: number; heading: number } => {
  const { points, cumulative, length } = line;
  if (points.length === 1) return { x: points[0][0], y: points[0][1], heading: 0 };
  const target = Math.min(Math.max(f, 0), 1) * length;
  let i = 1;
  while (i < points.length - 1 && cumulative[i] < target) i++;
  const [ax, ay] = points[i - 1];
  const [bx, by] = points[i];
  const seg = cumulative[i] - cumulative[i - 1] || 1;
  const t = (target - cumulative[i - 1]) / seg;
  return { x: ax + (bx - ax) * t, y: ay + (by - ay) * t, heading: Math.atan2(by - ay, bx - ax) };
};

/** Polyline → path data (for dash-based drawing with pathLength = 1). */
export const polylinePath = (points: readonly Point[]): string =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

export interface Box {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const boundsOf = (lines: readonly Point[][]): Box => {
  const box = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  for (const line of lines)
    for (const [x, y] of line) {
      box.x1 = Math.min(box.x1, x);
      box.y1 = Math.min(box.y1, y);
      box.x2 = Math.max(box.x2, x);
      box.y2 = Math.max(box.y2, y);
    }
  return box;
};
