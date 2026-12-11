/**
 * digits-direction: a word and a number on one line. The line of text runs right to left (coral);
 * the digits of the number run left to right (teal).
 * Labels: text, number. Arabic: word "ghurfa" and the digits 1-2-3 from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";
import { getNumber } from "@/lib/content/glossary";

const WORD = getWord("ghurfa")?.ar ?? "";
const NUMBER = ["n1", "n2", "n3"].map((id) => getNumber(id)?.digits ?? "").join("");

export const digitsDirection: DiagramDef = {
  labels: ["text", "number"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-numbers-digits-direction-a"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-a" />
        </marker>
        <marker
          id="arr-numbers-digits-direction-b"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-b" />
        </marker>
      </defs>
      <SvgArabicText text={WORD} x={740} y={170} size={150} />
      <rect x="95" y="60" width="350" height="220" rx="28" className="dg-ln dg-st-a dg-fill-paper" />
      <SvgArabicText text={NUMBER} x={270} y={170} size={160} />
      <path d="M130 320 H410" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-numbers-digits-direction-a)" />
      <text x="270" y="385" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("number")}
      </text>
      <path d="M900 440 H100" className="dg-ln-bold dg-st-b" markerEnd="url(#arr-numbers-digits-direction-b)" />
      <text x="500" y="495" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("text")}
      </text>
    </DiagramSvg>
  ),
};
