/**
 * dots-make-letter: five letters that share one skeleton and differ only by their dots.
 * Labels: skeleton. Arabic: letters ba ta tha nun ya, initial forms.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { LetterPosition } from "@/types/content";

const FORMS = ["ba", "ta", "tha", "nun", "ya"].map((id) =>
  contextualForm(getLetter(id)?.char ?? "", LetterPosition.Initial),
);

export const dotsMakeLetter: DiagramDef = {
  labels: ["skeleton"],
  Component: ({ label }) => (
    <DiagramSvg>
      <rect x="60" y="80" width="880" height="270" rx="32" className="dg-ln dg-fill-paper" />
      {FORMS.map((text, i) => (
        <SvgArabicText key={i} text={text} x={840 - i * 170} y={185} size={240} />
      ))}
      <path d="M110 410 H890" className="dg-ln-bold dg-st-a" />
      <path d="M110 395 V425 M890 395 V425" className="dg-ln-bold dg-st-a" />
      <text x="500" y="475" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("skeleton")}
      </text>
    </DiagramSvg>
  ),
};
