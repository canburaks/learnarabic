/**
 * lam-alif-fuse: ل + ا is never written apart; it fuses into لا.
 * Labels: apart, fused. Arabic: letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";

const char = (id: string) => getLetter(id)?.char ?? "";

export const lamAlifFuse: DiagramDef = {
  labels: ["apart", "fused"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-special-forms-lam-alif"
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
      <rect x="60" y="90" width="430" height="250" rx="28" className="dg-ln dg-dash dg-st-b dg-fill-paper" />
      <SvgArabicText text={char("lam")} x={150} y={215} size={170} />
      <text x="275" y="215" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-muted">
        +
      </text>
      <SvgArabicText text={char("alif")} x={400} y={215} size={170} />
      <path d="M85 115 L465 315 M465 115 L85 315" className="dg-ln dg-st-b" />
      <path d="M515 215 H610" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-special-forms-lam-alif)" />
      <rect x="640" y="90" width="300" height="250" rx="28" className="dg-ln-bold dg-st-a dg-fill-paper" />
      <SvgArabicText text={char("lam-alif")} x={790} y={215} size={230} />
      <text x="275" y="430" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("apart")}
      </text>
      <text x="790" y="430" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("fused")}
      </text>
    </DiagramSvg>
  ),
};
