/**
 * four-forms-links: one letter in its four forms; under each, which neighbours it links to.
 * Labels: isolated, initial, medial, final. Arabic: letter bā' from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { LetterPosition } from "@/types/content";

const CHAR = getLetter("ba")?.char ?? "";

// Right to left on the page (isolated on the right, like the rest of the site). `right`/`left`: the stroke reaches the neighbour on that side.
const FORMS = [
  { key: "isolated", pos: LetterPosition.Isolated, cx: 810, right: false, left: false, cls: "dg-form-isolated" },
  { key: "initial", pos: LetterPosition.Initial, cx: 605, right: false, left: true, cls: "dg-form-initial" },
  { key: "medial", pos: LetterPosition.Medial, cx: 395, right: true, left: true, cls: "dg-form-medial" },
  { key: "final", pos: LetterPosition.Final, cx: 190, right: true, left: false, cls: "dg-form-final" },
] as const;

export const fourFormsLinks: DiagramDef = {
  labels: ["isolated", "initial", "medial", "final"],
  Component: ({ label }) => (
    <DiagramSvg>
      {FORMS.map((f) => (
        <g key={f.key}>
          <SvgArabicText text={contextualForm(CHAR, f.pos)} x={f.cx} y={175} size={230} className={f.cls} />
          <rect x={f.cx - 26} y="304" width="52" height="52" rx="14" className="dg-ln dg-fill-paper" />
          {f.right && <path d={`M${f.cx + 26} 330 H${f.cx + 84}`} className="dg-ln-bold dg-st-a" />}
          {f.left && <path d={`M${f.cx - 26} 330 H${f.cx - 84}`} className="dg-ln-bold dg-st-a" />}
          <text x={f.cx} y="440" textAnchor="middle" dy="0.35em" className={`dg-lbl dg-lbl-sm ${f.cls}`}>
            {label(f.key)}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};
