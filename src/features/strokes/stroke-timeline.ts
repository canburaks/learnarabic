import { type LetterStroke, StrokeKind } from "@/types/content";
import { type Point, type Polyline, pointAt, samplePath, toPolyline } from "@/lib/glyph/stroke-path";
import { PlaybackConfig } from "@/features/strokes/stroke-config";

/** What the pen does during a phase. */
export const PenPhase = {
  /** Pen comes down onto the first start point. */
  Approach: "approach",
  /** Pen rises off the paper. */
  Lift: "lift",
  /** Pen travels in the air (no ink). */
  Travel: "travel",
  /** Pen lands on the next start point. */
  Land: "land",
  /** Pen down, ink flowing. */
  Draw: "draw",
  /** Pen leaves after the last stroke. */
  Leave: "leave",
} as const;
export type PenPhase = (typeof PenPhase)[keyof typeof PenPhase];

export interface TimelinePhase {
  phase: PenPhase;
  /** Stroke this phase belongs to (the stroke about to be / being drawn). */
  stroke: number;
  start: number;
  end: number;
  from: Point;
  to: Point;
}

export interface PreparedStroke {
  stroke: LetterStroke;
  line: Polyline;
}

export interface StrokeTimeline {
  strokes: PreparedStroke[];
  phases: TimelinePhase[];
  total: number;
  /** [start, end] of each stroke's Draw phase. */
  drawWindows: [number, number][];
}

export const prepareStrokes = (strokes: readonly LetterStroke[]): PreparedStroke[] =>
  strokes.map((stroke) => ({ stroke, line: toPolyline(samplePath(stroke.d)) }));

const drawDuration = ({ stroke, line }: PreparedStroke) =>
  stroke.kind === StrokeKind.Dot
    ? PlaybackConfig.dotDraw
    : Math.max(PlaybackConfig.minDraw, line.length / PlaybackConfig.inkSpeed);

/** Builds the whole pen choreography: approach, draw, lift, travel, land … leave. */
export const buildTimeline = (strokes: PreparedStroke[]): StrokeTimeline => {
  const phases: TimelinePhase[] = [];
  const drawWindows: [number, number][] = [];
  let t = 0;
  const push = (phase: PenPhase, stroke: number, duration: number, from: Point, to: Point) => {
    phases.push({ phase, stroke, start: t, end: t + duration, from, to });
    t += duration;
  };
  strokes.forEach((s, i) => {
    const start = s.line.points[0];
    const end = s.line.points[s.line.points.length - 1];
    if (i === 0) push(PenPhase.Approach, i, PlaybackConfig.approach, start, start);
    else {
      const prev = strokes[i - 1].line.points[strokes[i - 1].line.points.length - 1];
      const air = Math.hypot(start[0] - prev[0], start[1] - prev[1]) / PlaybackConfig.airSpeed;
      const travel = Math.max(PlaybackConfig.minTravel, air) + (s.stroke.isDelayed ? PlaybackConfig.delayedPause : 0);
      push(PenPhase.Lift, i, PlaybackConfig.lift, prev, prev);
      push(PenPhase.Travel, i, travel, prev, start);
      push(PenPhase.Land, i, PlaybackConfig.land, start, start);
    }
    const drawStart = t;
    push(PenPhase.Draw, i, drawDuration(s), start, end);
    drawWindows.push([drawStart, t]);
  });
  const last = strokes[strokes.length - 1]?.line.points.at(-1) ?? [0, 0];
  if (strokes.length) push(PenPhase.Leave, strokes.length - 1, PlaybackConfig.leave, last, last);
  return { strokes, phases, total: t, drawWindows };
};

/** Smooth ease for pen height and air travel. */
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

export interface PenState {
  x: number;
  y: number;
  /** 0 = touching the paper, 1 = fully lifted. */
  height: number;
  phase: PenPhase;
  /** Stroke the pen is working on. */
  stroke: number;
  /** Ink progress 0..1 per stroke. */
  progress: number[];
}

/** Pen position, height and ink progress at time t. */
export const penStateAt = (timeline: StrokeTimeline, t: number): PenState => {
  const { phases, strokes, drawWindows } = timeline;
  const progress = drawWindows.map(([a, b]) => (t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a)));
  const p = phases.find((ph) => t < ph.end) ?? phases[phases.length - 1];
  if (!p) return { x: 0, y: 0, height: 1, phase: PenPhase.Leave, stroke: 0, progress };
  const f = p.end > p.start ? Math.min(Math.max((t - p.start) / (p.end - p.start), 0), 1) : 1;
  const base = { phase: p.phase, stroke: p.stroke, progress };
  switch (p.phase) {
    case PenPhase.Approach:
      return { ...base, x: p.from[0], y: p.from[1], height: 1 - easeInOut(f) };
    case PenPhase.Lift:
      return { ...base, x: p.from[0], y: p.from[1], height: easeInOut(f) };
    case PenPhase.Travel: {
      const e = easeInOut(f);
      return { ...base, x: p.from[0] + (p.to[0] - p.from[0]) * e, y: p.from[1] + (p.to[1] - p.from[1]) * e, height: 1 };
    }
    case PenPhase.Land:
      return { ...base, x: p.from[0], y: p.from[1], height: 1 - easeInOut(f) };
    case PenPhase.Draw: {
      const pt = pointAt(strokes[p.stroke].line, f);
      return { ...base, x: pt.x, y: pt.y, height: 0 };
    }
    case PenPhase.Leave:
      return { ...base, x: p.from[0], y: p.from[1], height: easeInOut(f) };
  }
};

/** Index of the stroke active at time t (for step controls and highlighting). */
export const strokeAt = (timeline: StrokeTimeline, t: number): number =>
  (timeline.phases.find((ph) => t < ph.end) ?? timeline.phases[timeline.phases.length - 1])?.stroke ?? 0;

/** Time at which stroke i begins (its lift/approach phase). */
export const strokeStartTime = (timeline: StrokeTimeline, i: number): number =>
  timeline.phases.find((ph) => ph.stroke === i)?.start ?? 0;
