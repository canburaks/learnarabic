/**
 * how-review: review dots on a timeline with growing gaps (1 · 3 · 7 · 16 · 35 · 75 · 150 days).
 * Labels: days. Numbers are literal (language-neutral).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";

const STEPS = [
  { days: 1, x: 100, r: 16 },
  { days: 3, x: 190, r: 21 },
  { days: 7, x: 290, r: 27 },
  { days: 16, x: 405, r: 35 },
  { days: 35, x: 540, r: 44 },
  { days: 75, x: 695, r: 54 },
  { days: 150, x: 865, r: 66 },
];

export const howReview: DiagramDef = {
  labels: ["days"],
  Component: ({ label }) => (
    <DiagramSvg>
      <path d="M60 320 H940" className="dg-ln" />
      {STEPS.map((s, i) => (
        <g key={s.days}>
          <circle
            cx={s.x}
            cy={320 - s.r}
            r={s.r}
            className={i === STEPS.length - 1 ? "dg-ln-thin dg-fill-a" : "dg-ln-thin dg-fill-soft"}
          />
          <path d={`M${s.x} 320 V342`} className="dg-ln-thin" />
          <text x={s.x} y="385" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
            {s.days}
          </text>
        </g>
      ))}
      <text x="500" y="470" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-a">
        {label("days")}
      </text>
    </DiagramSvg>
  ),
};
