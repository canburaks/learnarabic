/**
 * reading-direction: a word with a right-to-left arrow under it; START on the right, END on the left.
 * Labels: start, end. Arabic: word "qalam" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("qalam")?.voweled ?? "";

export const readingDirection: DiagramDef = {
  labels: ["start", "end"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-reading-direction"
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
      <rect x="250" y="40" width="500" height="335" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={WORD} x={500} y={185} size={170} />
      <path d="M800 420 H220" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-reading-direction)" />
      <circle cx="800" cy="420" r="12" className="dg-fill-a" />
      <text x="800" y="480" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("start")}
      </text>
      <text x="200" y="480" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("end")}
      </text>
    </DiagramSvg>
  ),
};
