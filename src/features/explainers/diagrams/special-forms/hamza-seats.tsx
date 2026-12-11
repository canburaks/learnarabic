/**
 * hamza-seats: one hamza sound branching to its four seats (أ إ ؤ ئ).
 * Labels: sound, seats. Arabic: letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const char = (id: string) => getLetter(id)?.char ?? "";
const SEATS = ["alif-hamza-above", "alif-hamza-below", "waw-hamza", "ya-hamza"] as const;
const BOX_W = 190;
const GAP = 25;
const LEFT = (1000 - (SEATS.length * BOX_W + (SEATS.length - 1) * GAP)) / 2;

export const hamzaSeats: DiagramDef = {
  labels: ["sound", "seats"],
  Component: ({ label }) => (
    <DiagramSvg>
      <circle cx="500" cy="130" r="80" className="dg-ln-bold dg-st-a dg-fill-paper" />
      <SvgArabicText text={char("hamza")} x={500} y={130} size={150} />
      <text x="620" y="130" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("sound")}
      </text>
      {SEATS.map((id, i) => {
        const x = LEFT + i * (BOX_W + GAP);
        const cx = x + BOX_W / 2;
        return (
          <g key={id}>
            <path d={`M500 212 L${cx} 290`} className="dg-ln dg-dash dg-st-muted" />
            <rect x={x} y="290" width={BOX_W} height="150" rx="24" className="dg-ln dg-fill-paper" />
            <SvgArabicText text={char(id)} x={cx} y={375} size={130} />
          </g>
        );
      })}
      <text x="500" y="487" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("seats")}
      </text>
    </DiagramSvg>
  ),
};
