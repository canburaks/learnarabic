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
      <rect x="60" y="40" width="880" height="225" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={WORD?.voweled ?? ""} x={640} y={142} size={120} />
      <text x="110" y="152" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("marked")}
      </text>
      <rect x="60" y="295" width="880" height="225" rx="28" className="dg-ln-bold dg-st-a dg-fill-paper" />
      <SvgArabicText text={WORD?.ar ?? ""} x={640} y={397} size={120} />
      <text x="110" y="407" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("plain")}
      </text>
    </DiagramSvg>
  ),
};
