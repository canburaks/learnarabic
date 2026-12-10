/**
 * Pure geometry helpers for SVG outlines produced by `getGlyphOutline`.
 * All coordinates are in font units (y axis already flipped by opentype's getPath).
 */

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OutlineMark {
  d: string;
  box: Box;
}

export interface OutlineParts {
  /** The main stroke body (largest sub-path). */
  body: string;
  /** Dots, hamza and other small detached marks. */
  marks: OutlineMark[];
}

/** Marks smaller than this fraction of the body area count as dots. */
const MARK_AREA_RATIO = 0.18;
/** A dot is roughly square: width/height within [1/limit, limit]. */
const DOT_ASPECT_LIMIT = 2.2;

const NUMBER = /-?\d*\.?\d+(?:e-?\d+)?/gi;

export const parseViewBox = (viewBox: string): Box => {
  const [x, y, width, height] = viewBox.split(/\s+/).map(Number);
  return { x, y, width, height };
};

export const formatViewBox = (box: Box): string => `${box.x} ${box.y} ${box.width} ${box.height}`;

export const unionBoxes = (boxes: readonly Box[]): Box => {
  const x1 = Math.min(...boxes.map((b) => b.x));
  const y1 = Math.min(...boxes.map((b) => b.y));
  const x2 = Math.max(...boxes.map((b) => b.x + b.width));
  const y2 = Math.max(...boxes.map((b) => b.y + b.height));
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
};

/** Control-point bounds of a sub-path (good enough for classification). */
export const subpathBox = (d: string): Box => {
  const nums = (d.match(NUMBER) ?? []).map(Number);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    xs.push(nums[i]);
    ys.push(nums[i + 1]);
  }
  const x1 = Math.min(...xs);
  const y1 = Math.min(...ys);
  return { x: x1, y: y1, width: Math.max(...xs) - x1, height: Math.max(...ys) - y1 };
};

export const splitSubpaths = (d: string): string[] =>
  d.split(/(?=M)/).map((s) => s.trim()).filter(Boolean);

/** Splits an outline into its stroke body and detached marks (dots, hamza). */
export const splitOutline = (d: string): OutlineParts => {
  const parts = splitSubpaths(d).map((sub) => ({ d: sub, box: subpathBox(sub) }));
  const area = (b: Box) => b.width * b.height;
  const body = parts.reduce((a, b) => (area(b.box) > area(a.box) ? b : a), parts[0]);
  const bodyArea = area(body.box);
  const marks = parts.filter((p) => p !== body && area(p.box) < bodyArea * MARK_AREA_RATIO);
  const bodyPaths = parts.filter((p) => p === body || !marks.includes(p)).map((p) => p.d);
  return { body: bodyPaths.join(""), marks };
};

export const isDotLike = (mark: OutlineMark): boolean => {
  const ratio = mark.box.width / Math.max(mark.box.height, 1);
  return ratio <= DOT_ASPECT_LIMIT && ratio >= 1 / DOT_ASPECT_LIMIT;
};

export type DotSide = "above" | "below";

export interface DotSummary {
  count: number;
  side: DotSide;
}

/** Counts dot-like marks and whether they sit above or below the body. */
export const summariseDots = (d: string): DotSummary | null => {
  const { body, marks } = splitOutline(d);
  const dots = marks.filter(isDotLike);
  if (dots.length === 0) return null;
  const bodyBox = subpathBox(body);
  const bodyCentre = bodyBox.y + bodyBox.height / 2;
  const dotCentre = dots.reduce((sum, m) => sum + m.box.y + m.box.height / 2, 0) / dots.length;
  return { count: dots.length, side: dotCentre < bodyCentre ? "above" : "below" };
};
