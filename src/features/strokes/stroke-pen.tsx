import { DrawingConfig } from "@/features/strokes/stroke-config";

interface StrokePenProps {
  x: number;
  y: number;
  /** 0 = on the paper, 1 = lifted. */
  height: number;
  /** Barrel angle in degrees (screen, clockwise from "right"). */
  angle: number;
  /** Fades the pen out when the drawing is finished. */
  opacity?: number;
}

const { penLength: L, penWidth: W, liftOffset } = DrawingConfig;
const half = W / 2;

/** Pen outline in local coordinates: tip at the origin, barrel along +x. */
function PenShape({ isShadow = false }: { isShadow?: boolean }) {
  if (isShadow) {
    return (
      <g className="fill-foreground">
        <path d={`M0 0 L${L * 0.25} ${-half} L${L} ${-half} L${L} ${half} L${L * 0.25} ${half} Z`} />
      </g>
    );
  }
  return (
    <g strokeWidth={3} strokeLinejoin="round">
      {/* hand mass holding the pen (shows where the hand sits and what it covers) */}
      <ellipse cx={L * 0.5} cy={0} rx={L * 0.42} ry={L * 0.26} className="fill-foreground/7" />
      {/* barrel */}
      <rect
        x={L * 0.42}
        y={-half}
        width={L * 0.58}
        height={W}
        rx={half * 0.6}
        className="fill-card stroke-muted-foreground"
      />
      {/* grip, where the fingers hold */}
      <rect x={L * 0.2} y={-half} width={L * 0.26} height={W} rx={half * 0.5} className="fill-primary stroke-primary" />
      {/* cone */}
      <path
        d={`M${L * 0.08} ${-half * 0.45} L${L * 0.2} ${-half} L${L * 0.2} ${half} L${L * 0.08} ${half * 0.45} Z`}
        className="fill-muted stroke-muted-foreground"
      />
      {/* tip */}
      <path
        d={`M0 0 L${L * 0.08} ${-half * 0.45} L${L * 0.08} ${half * 0.45} Z`}
        className="fill-foreground stroke-foreground"
      />
      {/* end cap */}
      <rect
        x={L * 0.93}
        y={-half}
        width={L * 0.07}
        height={W}
        rx={half * 0.4}
        className="fill-primary stroke-primary"
      />
    </g>
  );
}

/**
 * A ballpoint seen from above. When lifted it rises and its shadow separates,
 * so the learner sees "pen up, no ink" between strokes.
 */
export function StrokePen({ x, y, height, angle, opacity = 1 }: StrokePenProps) {
  const rise = liftOffset * height;
  return (
    <g pointerEvents="none" aria-hidden opacity={opacity}>
      <g
        transform={`translate(${x + rise * 0.7} ${y + rise * 0.9}) rotate(${angle})`}
        opacity={0.12 + 0.06 * (1 - height)}
      >
        <PenShape isShadow />
      </g>
      <g transform={`translate(${x} ${y - rise}) rotate(${angle}) scale(${1 + 0.05 * height})`}>
        <PenShape />
      </g>
      {height < 0.05 && <circle cx={x} cy={y} r={6} className="fill-foreground" />}
    </g>
  );
}
