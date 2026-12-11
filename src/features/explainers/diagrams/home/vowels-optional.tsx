/**
 * vowels-optional: the same word with and without its short-vowel marks.
 * Labels: marked, plain. Arabic: word "kitab" (voweled / bare).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("kitab");

export const vowelsOptional: DiagramDef = {
  labels: ["marked", "plain"],
  Component: ({ label }) => (
    <DiagramSvg>
      <rect x="60" y="70" width="880" height="190" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={WORD?.voweled ?? ""} x={640} y={155} size={130} />
      <text x="110" y="150" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("marked")}
      </text>
      <rect x="60" y="320" width="880" height="190" rx="28" className="dg-ln-bold dg-st-a dg-fill-paper" />
      <SvgArabicText text={WORD?.ar ?? ""} x={640} y={405} size={130} />
      <text x="110" y="400" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("plain")}
      </text>
    </DiagramSvg>
  ),
};
