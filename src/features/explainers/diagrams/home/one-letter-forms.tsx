/**
 * one-letter-forms: one letter drawn in its four positional forms, each in its form colour.
 * Labels: isolated, initial, medial, final. Arabic: letter ayn from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { LetterPosition } from "@/types/content";

const CHAR = getLetter("ayn")?.char ?? "";

/** Right → left, the order the eye meets them. */
const FORMS = [
  { position: LetterPosition.Isolated, cx: 830, cls: "dg-form-isolated" },
  { position: LetterPosition.Initial, cx: 610, cls: "dg-form-initial" },
  { position: LetterPosition.Medial, cx: 390, cls: "dg-form-medial" },
  { position: LetterPosition.Final, cx: 170, cls: "dg-form-final" },
] as const;

export const oneLetterForms: DiagramDef = {
  labels: FORMS.map((f) => f.position),
  Component: ({ label }) => (
    <DiagramSvg>
      {FORMS.map((f) => (
        <g key={f.position}>
          <rect x={f.cx - 100} y="80" width="200" height="340" rx="28" className="dg-ln dg-fill-paper" />
          <SvgArabicText text={contextualForm(CHAR, f.position)} x={f.cx} y={225} size={180} className={f.cls} />
          <text x={f.cx} y="470" textAnchor="middle" dy="0.35em" className={`dg-lbl dg-lbl-sm ${f.cls}`}>
            {label(f.position)}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};
