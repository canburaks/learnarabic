/**
 * ta-marbuta-pause: one word ending in ة, read -a alone and -t when a word follows.
 * Labels: pause, joined. Arabic: word "madina" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("madina")?.voweled ?? "";
const CASES = [
  { key: "pause", sound: "-a", x: 80, labelClass: "dg-lbl dg-lbl-muted", boxClass: "dg-ln dg-fill-paper" },
  { key: "joined", sound: "-t", x: 540, labelClass: "dg-lbl dg-lbl-a", boxClass: "dg-ln-bold dg-st-a dg-fill-paper" },
] as const;

export const taMarbutaPause: DiagramDef = {
  labels: ["pause", "joined"],
  Component: ({ label }) => (
    <DiagramSvg>
      <SvgArabicText text={WORD} x={500} y={125} size={170} />
      {CASES.map((c) => (
        <g key={c.key}>
          <path d={`M500 215 L${c.x + 190} 300`} className="dg-ln dg-dash dg-st-muted" />
          <rect x={c.x} y="300" width="380" height="180" rx="28" className={c.boxClass} />
          <text x={c.x + 190} y="350" textAnchor="middle" dy="0.35em" className={`${c.labelClass} dg-lbl-sm`}>
            {label(c.key)}
          </text>
          <text x={c.x + 190} y="425" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-plain">
            {c.sound}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};
