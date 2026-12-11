/**
 * how-learn: a new letter leads to a word you already know.
 * Labels: letter, word. Arabic: letter ba, word "bus" (international collection).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getWord } from "@/lib/content/words";

export const howLearn: DiagramDef = {
  labels: ["letter", "word"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-home-how-learn"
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
      <rect x="80" y="90" width="270" height="300" rx="32" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={getLetter("ba")?.char ?? ""} x={215} y={235} size={230} />
      <path d="M385 240 H615" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-home-how-learn)" />
      <rect x="650" y="90" width="270" height="300" rx="32" className="dg-ln-bold dg-st-a dg-fill-paper" />
      <SvgArabicText text={getWord("i-bus")?.ar ?? ""} x={785} y={225} size={150} />
      <text x="215" y="460" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("letter")}
      </text>
      <text x="785" y="460" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("word")}
      </text>
    </DiagramSvg>
  ),
};
