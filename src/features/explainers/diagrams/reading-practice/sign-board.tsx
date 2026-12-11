/**
 * sign-board: a bilingual sign. The Arabic line on top, the English line below it as the answer key.
 * Labels: english, answer-key. Arabic: "makhraj" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("r-makhraj")?.ar ?? "";

export const signBoard: DiagramDef = {
  labels: ["english", "answer-key"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-reading-practice-sign-board"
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
      <rect x="170" y="60" width="660" height="340" rx="32" className="dg-ln-bold dg-fill-paper" />
      <SvgArabicText text={WORD} x={500} y={140} size={170} />
      <path d="M200 295 H800" className="dg-ln-thin dg-st-muted" />
      <rect x="200" y="310" width="600" height="70" rx="16" className="dg-fill-soft" />
      <text x="500" y="345" textAnchor="middle" dy="0.35em" className="dg-lbl-lg dg-lbl dg-lbl-plain dg-lbl-a">
        {label("english")}
      </text>
      <path d="M500 462 V418" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-reading-practice-sign-board)" />
      <text x="500" y="495" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("answer-key")}
      </text>
    </DiagramSvg>
  ),
};
