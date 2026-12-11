/**
 * break-after: a word whose connected run stops after a non-connector, plus the six non-connectors.
 * Labels: joined, break. Arabic: word "kitab" split after its alif; letters alif dal dhal ra zay waw.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";
import { getLetter } from "@/lib/content/letters";

const WORD = getWord("kitab")?.ar ?? "";
/** Everything up to and including the alif, then the rest, drawn apart. */
const HEAD = WORD.slice(0, 3);
const TAIL = WORD.slice(3);
const NON_CONNECTORS = ["alif", "dal", "dhal", "ra", "zay", "waw"].map((id) => getLetter(id)?.char ?? "");

export const breakAfter: DiagramDef = {
  labels: ["joined", "break"],
  Component: ({ label }) => (
    <DiagramSvg>
      <SvgArabicText text={HEAD} x={640} y={160} size={190} />
      <SvgArabicText text={TAIL} x={290} y={160} size={190} />
      <path d="M470 80 V250" className="dg-ln-bold dg-st-b dg-dash" />
      <path d="M800 270 H500" className="dg-ln-bold dg-st-a" />
      <text x="650" y="330" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("joined")}
      </text>
      <text x="290" y="330" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("break")}
      </text>
      <rect x="150" y="375" width="700" height="160" rx="28" className="dg-ln dg-fill-paper" />
      {NON_CONNECTORS.map((ch, i) => (
        <SvgArabicText key={i} text={ch} x={775 - i * 115} y={442} size={120} className="dg-fill-b" />
      ))}
    </DiagramSvg>
  ),
};
