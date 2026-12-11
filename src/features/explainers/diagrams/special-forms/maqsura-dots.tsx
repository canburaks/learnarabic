/**
 * maqsura-dots: a final ي (two dots, ī) beside a final ى (no dots, ā).
 * Labels: dots, no-dots, sound-i, sound-a. Arabic: words "arabi" and "ala" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const CASES = [
  {
    word: "arabi",
    x: 70,
    label: "dots",
    sound: "sound-i",
    labelClass: "dg-lbl dg-lbl-b",
    boxClass: "dg-ln-bold dg-st-b dg-fill-paper",
  },
  {
    word: "ala",
    x: 530,
    label: "no-dots",
    sound: "sound-a",
    labelClass: "dg-lbl dg-lbl-a",
    boxClass: "dg-ln-bold dg-st-a dg-fill-paper",
  },
] as const;

export const maqsuraDots: DiagramDef = {
  labels: ["dots", "no-dots", "sound-i", "sound-a"],
  Component: ({ label }) => (
    <DiagramSvg>
      {CASES.map((c) => (
        <g key={c.word}>
          <rect x={c.x} y="70" width="400" height="320" rx="28" className={c.boxClass} />
          <text x={c.x + 200} y="120" textAnchor="middle" dy="0.35em" className={c.labelClass}>
            {label(c.label)}
          </text>
          <SvgArabicText text={getWord(c.word)?.ar ?? ""} x={c.x + 200} y={245} size={150} />
          <text x={c.x + 200} y="450" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-plain">
            {label(c.sound)}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};
