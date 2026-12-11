/**
 * chain-break: a word split into its separate chains, with the gaps after non-connecting letters,
 * above the six letters that never join to the left.
 * Labels: chain, gap. Arabic: word "madrasa" and the six letters from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getWord } from "@/lib/content/words";

const WORD = getWord("madrasa")?.ar ?? "";
const [M, D, R, S, T] = [...WORD];
// The word splits into three chains after the non-joining letters dāl and rā.
const CHAINS = [
  { text: (M ?? "") + (D ?? ""), x1: 660, x2: 860 },
  { text: R ?? "", x1: 470, x2: 570 },
  { text: (S ?? "") + (T ?? ""), x1: 140, x2: 380 },
];
const SIX = ["alif", "dal", "dhal", "ra", "zay", "waw"].map((id) => getLetter(id)?.char ?? "");

export const chainBreak: DiagramDef = {
  labels: ["chain", "gap"],
  Component: ({ label }) => (
    <DiagramSvg>
      {CHAINS.map((c) => (
        <g key={c.x1}>
          <rect x={c.x1} y="80" width={c.x2 - c.x1} height="190" rx="28" className="dg-ln dg-st-a dg-fill-paper" />
          <SvgArabicText text={c.text} x={(c.x1 + c.x2) / 2} y={172} size={140} />
        </g>
      ))}
      <path d="M615 70 V350" className="dg-ln dg-st-b dg-dash" />
      <path d="M425 70 V350" className="dg-ln dg-st-b dg-dash" />
      <text x="760" y="330" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("chain")}
      </text>
      <text x="615" y="388" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("gap")}
      </text>
      {SIX.map((ch, i) => (
        <SvgArabicText key={i} text={ch} x={750 - i * 100} y={478} size={80} />
      ))}
    </DiagramSvg>
  ),
};
