/**
 * lam-sun / lam-moon: the voweled word with brackets under the lam of ال and under the next letter.
 * Sun: lam silent, next letter doubled (×2). Moon: lam heard, next letter single (×1).
 * Labels: silent (sun) / heard (moon). Arabic: voweled word from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const SIZE = 210;
const BRACKET_Y = 420;

/** Bracket tick under x-extent [from, to]; the extents were measured for the word at SIZE (Amiri, x centred on 500). */
const bracket = (from: number, to: number, className: string) => (
  <path
    d={`M${from} ${BRACKET_Y - 18} V${BRACKET_Y} H${to} V${BRACKET_Y - 18}`}
    className={`dg-ln-bold ${className}`}
  />
);

interface LamRuleSpec {
  wordId: string;
  label: string;
  /** Bracket extents of the lam and of the next letter. */
  lam: [number, number];
  next: [number, number];
  /** Left edge of the word label (it runs right from here). */
  labelX: number;
  /** "×2" (doubled) or "×1" (single). */
  count: string;
  isSun: boolean;
}

const lamRule = ({ wordId, label: key, lam, next, labelX, count, isSun }: LamRuleSpec): DiagramDef => {
  const word = getWord(wordId)?.voweled ?? "";
  const lamClass = isSun ? "dg-st-b" : "dg-st-a";
  const lamLabel = isSun ? "dg-lbl-b" : "dg-lbl-a";
  return {
    labels: [key],
    Component: ({ label }) => (
      <DiagramSvg>
        <rect x="150" y="30" width="700" height="360" rx="28" className="dg-ln dg-fill-paper" />
        <SvgArabicText text={word} x={500} y={221} size={SIZE} />
        {bracket(lam[0], lam[1], lamClass)}
        <text x={labelX} y="475" dy="0.35em" className={`dg-lbl dg-lbl-plain ${lamLabel}`}>
          {label(key)}
        </text>
        {bracket(next[0], next[1], isSun ? "dg-st-a" : "dg-st-muted")}
        <text
          x={(next[0] + next[1]) / 2}
          y="475"
          textAnchor="middle"
          dy="0.35em"
          className={`dg-lbl-lg dg-lbl ${isSun ? "dg-lbl-a" : "dg-lbl-muted"}`}
        >
          {count}
        </text>
      </DiagramSvg>
    ),
  };
};

export const lamSun = lamRule({
  wordId: "r-ash-shams",
  label: "silent",
  lam: [684, 728],
  next: [562, 680],
  labelX: 705,
  count: "×2",
  isSun: true,
});
export const lamMoon = lamRule({
  wordId: "r-al-qamar",
  label: "heard",
  lam: [588, 635],
  next: [512, 584],
  labelX: 612,
  count: "×1",
  isSun: false,
});
