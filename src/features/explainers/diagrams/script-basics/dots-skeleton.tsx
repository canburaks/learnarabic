/**
 * dots-skeleton: five identical bodies, told apart only by their dots, with the real letters below.
 * Labels: body, dots. Arabic: letters bā', tā', thā', nūn, yā' (initial form) from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { LetterPosition } from "@/types/content";

// Dot offsets from the body centre (negative y = above).
const LETTERS = [
  { id: "ba", x: 850, dots: [[0, 52]] },
  {
    id: "ta",
    x: 675,
    dots: [
      [-16, -54],
      [16, -54],
    ],
  },
  {
    id: "tha",
    x: 500,
    dots: [
      [-20, -50],
      [20, -50],
      [0, -78],
    ],
  },
  { id: "nun", x: 325, dots: [[0, -56]] },
  {
    id: "ya",
    x: 150,
    dots: [
      [-16, 52],
      [16, 52],
    ],
  },
] as const;

export const dotsSkeleton: DiagramDef = {
  labels: ["body", "dots"],
  Component: ({ label }) => (
    <DiagramSvg>
      <text x="500" y="72" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("body")}
      </text>
      {LETTERS.map((l) => (
        <g key={l.id}>
          <path
            d={`M${l.x - 62} 205 H${l.x - 24} Q${l.x - 20} 160 ${l.x} 160 Q${l.x + 20} 160 ${l.x + 24} 205 H${l.x + 62}`}
            className="dg-ln-bold dg-st-a"
          />
          {l.dots.map(([dx, dy]) => (
            <circle key={`${dx}${dy}`} cx={l.x + dx} cy={190 + dy} r="12" className="dg-fill-b" />
          ))}
          <path d={`M${l.x} 300 V330`} className="dg-ln-thin dg-dash dg-st-muted" />
          <SvgArabicText
            text={contextualForm(getLetter(l.id)?.char ?? "", LetterPosition.Initial)}
            x={l.x}
            y={400}
            size={130}
          />
        </g>
      ))}
      <text x="500" y="492" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("dots")}
      </text>
    </DiagramSvg>
  ),
};
