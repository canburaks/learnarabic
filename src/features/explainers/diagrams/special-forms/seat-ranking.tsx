/**
 * seat-ranking: i > u > a decides the hamza seat (ya, waw, alif).
 * Labels: strongest, weakest. Arabic: letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const char = (id: string) => getLetter(id)?.char ?? "";
const ROWS = [
  { id: "ya-hamza", vowel: "i", cx: 220, className: "dg-ln-bold dg-st-a dg-fill-paper" },
  { id: "waw-hamza", vowel: "u", cx: 500, className: "dg-ln dg-fill-paper" },
  { id: "alif-hamza-above", vowel: "a", cx: 780, className: "dg-ln dg-fill-paper" },
] as const;

export const seatRanking: DiagramDef = {
  labels: ["strongest", "weakest"],
  Component: ({ label }) => (
    <DiagramSvg>
      <text x="220" y="125" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("strongest")}
      </text>
      <text x="780" y="125" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("weakest")}
      </text>
      {ROWS.map((r) => (
        <g key={r.id}>
          <rect x={r.cx - 115} y="165" width="230" height="220" rx="28" className={r.className} />
          <SvgArabicText text={char(r.id)} x={r.cx} y={280} size={170} />
          <text x={r.cx} y="455" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-plain">
            {r.vowel}
          </text>
        </g>
      ))}
      {[360, 640].map((x) => (
        <text key={x} x={x} y="275" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-muted">
          {">"}
        </text>
      ))}
    </DiagramSvg>
  ),
};
