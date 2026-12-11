/**
 * merged-letters: two Arabic letters (qaf, kaf) both written as one English letter.
 * Labels: arabic, english, letter. Arabic: letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const QAF = getLetter("qaf")?.char ?? "";
const KAF = getLetter("kaf")?.char ?? "";

export const mergedLetters: DiagramDef = {
  labels: ["arabic", "english", "letter"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-reading-practice-merged-letters"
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
      <text x="250" y="70" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("arabic")}
      </text>
      <text x="780" y="70" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("english")}
      </text>
      <rect x="130" y="120" width="240" height="170" rx="26" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={QAF} x={250} y={205} size={160} />
      <rect x="130" y="320" width="240" height="170" rx="26" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={KAF} x={250} y={405} size={160} />
      <path
        d="M385 205 C 480 205, 520 280, 650 290"
        className="dg-ln-bold dg-st-b"
        markerEnd="url(#arr-reading-practice-merged-letters)"
      />
      <path
        d="M385 405 C 480 405, 520 330, 650 320"
        className="dg-ln-bold dg-st-b"
        markerEnd="url(#arr-reading-practice-merged-letters)"
      />
      <rect x="660" y="240" width="230" height="130" rx="26" className="dg-ln dg-st-b dg-fill-soft" />
      <text
        transform="translate(775 305) scale(2)"
        textAnchor="middle"
        dy="0.35em"
        className="dg-lbl-lg dg-lbl dg-lbl-b"
      >
        {label("letter")}
      </text>
    </DiagramSvg>
  ),
};
