/**
 * silent-lam: the article ال written in full before a sun letter, with its lam marked as unpronounced.
 * Labels: written, silent. Arabic: word "ash-shams" (the sun) split after its alif.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("r-ash-shams")?.ar ?? "";
/** Alif stands alone (it never joins forward); the lam starts the connected rest. */
const ALIF = WORD.slice(0, 1);
const REST = WORD.slice(1);

export const silentLam: DiagramDef = {
  labels: ["written", "silent"],
  Component: ({ label }) => (
    <DiagramSvg>
      <rect x="60" y="50" width="880" height="290" rx="32" className="dg-ln dg-fill-paper" />
      <rect x="700" y="95" width="90" height="170" rx="24" className="dg-hl" />
      <SvgArabicText text={ALIF} x={850} y={160} size={200} />
      <SvgArabicText text={REST} x={790} y={160} size={200} textAnchor="start" />
      <path d="M745 360 V420" className="dg-ln-bold dg-st-b" />
      <text x="745" y="465" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("silent")}
      </text>
      <path d="M400 360 V420" className="dg-ln-bold dg-st-a" />
      <text x="400" y="465" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("written")}
      </text>
    </DiagramSvg>
  ),
};
