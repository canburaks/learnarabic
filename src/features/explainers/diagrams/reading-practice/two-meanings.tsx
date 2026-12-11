/**
 * two-meanings: one Arabic word branching into its Arabic meaning and the meaning of the lookalike word.
 * Labels: from-a, meaning-a, from-b, meaning-b. One DiagramDef per Arabic word (factory).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

export const twoMeanings = (wordId: string): DiagramDef => {
  const word = getWord(wordId)?.ar ?? "";
  const marker = `arr-reading-practice-two-meanings-${wordId}`;
  return {
    labels: ["from-a", "meaning-a", "from-b", "meaning-b"],
    Component: ({ label }) => (
      <DiagramSvg>
        <defs>
          <marker id={marker} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-ink" />
          </marker>
        </defs>
        <rect x="300" y="45" width="400" height="185" rx="28" className="dg-ln dg-fill-paper" />
        <SvgArabicText text={word} x={500} y={120} size={140} />
        <path d="M440 232 C 400 285, 300 280, 270 320" className="dg-ln dg-st-a" markerEnd={`url(#${marker})`} />
        <path
          d="M560 232 C 600 285, 700 280, 730 320"
          className="dg-ln dg-st-b dg-dash"
          markerEnd={`url(#${marker})`}
        />
        <rect x="60" y="330" width="420" height="170" rx="26" className="dg-ln dg-st-a dg-fill-soft" />
        <text x="270" y="385" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-a">
          {label("from-a")}
        </text>
        <text x="270" y="450" textAnchor="middle" dy="0.35em" className="dg-lbl-lg dg-lbl dg-lbl-plain">
          {label("meaning-a")}
        </text>
        <rect x="520" y="330" width="420" height="170" rx="26" className="dg-ln dg-st-b dg-fill-paper" />
        <text x="730" y="385" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-b">
          {label("from-b")}
        </text>
        <text x="730" y="450" textAnchor="middle" dy="0.35em" className="dg-lbl-lg dg-lbl dg-lbl-plain">
          {label("meaning-b")}
        </text>
      </DiagramSvg>
    ),
  };
};

export const twoMeaningsMusafir = twoMeanings("r-musafir");
export const twoMeaningsSafar = twoMeanings("r-safar");
