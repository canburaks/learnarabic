import { type Box, type Point, type Polyline, toPolyline } from "@/lib/glyph/stroke-path";
import { NarrationConfig } from "@/features/strokes/stroke-config";

/** Eight screen directions (y grows downwards). */
export const MoveDirection = {
  /** Back along the line just drawn (a retrace, e.g. up the stem of ل and down again). */
  Back: "back",
  Right: "right",
  DownRight: "downRight",
  Down: "down",
  DownLeft: "downLeft",
  Left: "left",
  UpLeft: "upLeft",
  Up: "up",
  UpRight: "upRight",
} as const;
export type MoveDirection = (typeof MoveDirection)[keyof typeof MoveDirection];

/** Index = round(heading / 45°) mod 8, heading measured clockwise from "right" on screen. */
const DIRECTIONS: MoveDirection[] = [
  MoveDirection.Right,
  MoveDirection.DownRight,
  MoveDirection.Down,
  MoveDirection.DownLeft,
  MoveDirection.Left,
  MoveDirection.UpLeft,
  MoveDirection.Up,
  MoveDirection.UpRight,
];

export const VerticalZone = { High: "high", Middle: "middle", Line: "line", Below: "below" } as const;
export type VerticalZone = (typeof VerticalZone)[keyof typeof VerticalZone];
export const HorizontalZone = { Right: "right", Centre: "centre", Left: "left" } as const;
export type HorizontalZone = (typeof HorizontalZone)[keyof typeof HorizontalZone];
export const LoopTurn = { Clockwise: "clockwise", Anticlockwise: "anticlockwise" } as const;
export type LoopTurn = (typeof LoopTurn)[keyof typeof LoopTurn];

/** A language-neutral description of one stroke; components turn it into text. */
export interface StrokeDescription {
  start: { vertical: VerticalZone; horizontal: HorizontalZone };
  /** Moves before a loop (or the whole stroke when there is no loop). */
  before: MoveDirection[];
  loop?: LoopTurn;
  /** Moves after the loop closes. */
  after: MoveDirection[];
}

const BASELINE = 1000;

const zoneOf = ([x, y]: Point, box: Box): StrokeDescription["start"] => {
  const w = box.x2 - box.x1 || 1;
  const rel = (x - box.x1) / w;
  const horizontal = rel > 2 / 3 ? HorizontalZone.Right : rel < 1 / 3 ? HorizontalZone.Left : HorizontalZone.Centre;
  const { highAbove, lineAbove, lineBelow } = NarrationConfig;
  const vertical =
    y > BASELINE + lineBelow
      ? VerticalZone.Below
      : y >= BASELINE - lineAbove
        ? VerticalZone.Line
        : y < BASELINE - highAbove
          ? VerticalZone.High
          : VerticalZone.Middle;
  return { vertical, horizontal };
};

/** Resamples at equal arc steps. */
const resample = (line: Polyline, step: number): Point[] => {
  const out: Point[] = [line.points[0]];
  let next = step;
  for (let i = 1; i < line.points.length; i++) {
    const [ax, ay] = line.points[i - 1];
    const [bx, by] = line.points[i];
    const a = line.cumulative[i - 1];
    const b = line.cumulative[i];
    while (next <= b && b > a) {
      const t = (next - a) / (b - a);
      out.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
      next += step;
    }
  }
  const last = line.points[line.points.length - 1];
  if (out[out.length - 1] !== last) out.push(last);
  return out;
};

/** Main directions of a polyline: quantised headings, short runs folded into neighbours. */
const movesOf = (points: Point[]): MoveDirection[] => {
  const line = toPolyline(points);
  if (line.length < NarrationConfig.minMoveLength) return [];
  const pts = resample(line, line.length / NarrationConfig.samples);
  const runs: { dir: number; len: number; pts: Point[] }[] = [];
  for (let i = 1; i < pts.length; i++) {
    const heading = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    const dir = ((Math.round(heading / (Math.PI / 4)) % 8) + 8) % 8;
    const len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const last = runs[runs.length - 1];
    if (last && last.dir === dir) {
      last.len += len;
      last.pts.push(pts[i]);
    } else runs.push({ dir, len, pts: [pts[i - 1], pts[i]] });
  }
  const minRun = Math.max(line.length * NarrationConfig.minRunShare, NarrationConfig.minMoveLength);
  // Fold the shortest run below the threshold into its longer neighbour until all runs are long enough.
  while (runs.length > 1) {
    let k = -1;
    runs.forEach((r, i) => {
      if (r.len < minRun && (k < 0 || r.len < runs[k].len)) k = i;
    });
    if (k < 0) break;
    const left = runs[k - 1];
    const right = runs[k + 1];
    const into = !left ? right : !right ? left : left.len >= right.len ? left : right;
    into.len += runs[k].len;
    if (into === left) left.pts.push(...runs[k].pts);
    else right.pts.unshift(...runs[k].pts);
    runs.splice(k, 1);
    for (let i = runs.length - 1; i > 0; i--)
      if (runs[i].dir === runs[i - 1].dir) {
        runs[i - 1].len += runs[i].len;
        runs[i - 1].pts.push(...runs[i].pts);
        runs.splice(i, 1);
      }
  }
  // A move straight back over the previous one (its middle lies on the previous run) is a retrace.
  const isRetrace = (r: (typeof runs)[number], prev: (typeof runs)[number]) => {
    if ((r.dir - prev.dir + 8) % 8 !== 4) return false;
    const [mx, my] = r.pts[Math.floor(r.pts.length / 2)];
    return prev.pts.some(([x, y]) => Math.hypot(x - mx, y - my) < NarrationConfig.retraceDistance);
  };
  return runs
    .slice(0, NarrationConfig.maxMoves)
    .map((r, i, all) => (i > 0 && isRetrace(r, all[i - 1]) ? MoveDirection.Back : DIRECTIONS[r.dir]));
};

/** Signed polygon area (shoelace). */
const areaOf = (pts: Point[]): number => {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  return a / 2;
};

/** Finds a closed loop: the longest arc that returns close to an earlier point. */
const findLoop = (line: Polyline): { from: number; to: number } | null => {
  const { points, cumulative, length } = line;
  let best: { from: number; to: number; arc: number } | null = null;
  for (let i = 0; i < points.length; i++)
    for (let j = i + 2; j < points.length; j++) {
      const arc = cumulative[j] - cumulative[i];
      if (arc < length * NarrationConfig.loopMinShare || arc < NarrationConfig.loopMinArc) continue;
      const d = Math.hypot(points[j][0] - points[i][0], points[j][1] - points[i][1]);
      if (d >= NarrationConfig.loopCloseDistance || (best && arc <= best.arc)) continue;
      // A retrace (up and back down the same line) closes too but encloses no area.
      if (Math.abs(areaOf(points.slice(i, j + 1))) < arc * arc * NarrationConfig.loopMinRoundness) continue;
      best = { from: i, to: j, arc };
    }
  return best;
};

const turningOf = (points: Point[]): number => {
  let total = 0;
  let prev: number | null = null;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    if (Math.hypot(dx, dy) < 1e-6) continue;
    const h = Math.atan2(dy, dx);
    if (prev !== null) {
      let d = h - prev;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      total += d;
    }
    prev = h;
  }
  return total;
};

/** Describes where a stroke starts and how the pen moves (from geometry only). */
export const describeStroke = (points: Point[], bodyBox: Box): StrokeDescription => {
  const start = zoneOf(points[0], bodyBox);
  const line = toPolyline(points);
  const loop = findLoop(line);
  if (!loop) return { start, before: movesOf(points), after: [] };
  const loopPts = points.slice(loop.from, loop.to + 1);
  // Screen y points down, so a positive heading change turns clockwise on screen.
  const turn = turningOf(loopPts) >= 0 ? LoopTurn.Clockwise : LoopTurn.Anticlockwise;
  return {
    start,
    before: movesOf(points.slice(0, loop.from + 1)),
    loop: turn,
    after: movesOf(points.slice(loop.to)),
  };
};

/** Whether a dot stroke sits below the baseline. */
export const isBelowLine = (points: Point[]): boolean => {
  const y = points.reduce((s, p) => s + p[1], 0) / points.length;
  return y > BASELINE;
};
