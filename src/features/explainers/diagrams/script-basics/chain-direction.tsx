/**
 * chain-direction: three separate letters numbered right to left, then the same letters joined into one word.
 * Labels: apart, joined. Arabic: word "bayt" and its letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getWord } from "@/lib/content/words";

const WORD = getWord("bayt")?.ar ?? "";
// Reading order: the first letter is on the right.
const STEPS = [
  { n: "1", x: 740, char: getLetter("ba")?.char ?? "" },
  { n: "2", x: 500, char: getLetter("ya")?.char ?? "" },
  { n: "3", x: 260, char: getLetter("ta")?.char ?? "" },
];

export const chainDirection: DiagramDef = {
  labels: ["apart", "joined"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-script-basics-chain-direction"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-a" />
        </marker>
      </defs>
      <text x="500" y="75" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("apart")}
      </text>
      {STEPS.map((s) => (
        <g key={s.n}>
          <SvgArabicText text={s.char} x={s.x} y={175} size={150} />
          <circle cx={s.x} cy={285} r="28" className="dg-fill-a" />
          <text x={s.x} y="285" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-on-a">
            {s.n}
          </text>
        </g>
      ))}
      <path d="M702 285 H548" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-script-basics-chain-direction)" />
      <path d="M462 285 H308" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-script-basics-chain-direction)" />
      <path d="M200 350 H800" className="dg-ln-thin dg-dash dg-st-muted" />
      <text x="500" y="395" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("joined")}
      </text>
      <SvgArabicText text={WORD} x={500} y={470} size={150} />
    </DiagramSvg>
  ),
};
