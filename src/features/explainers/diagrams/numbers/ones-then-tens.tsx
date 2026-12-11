/**
 * ones-then-tens: "five and twenty" = 25. Right to left: the ones word, the letter wāw (and), the tens word;
 * ones in teal, tens in coral, the total below.
 * Labels: ones, tens. Arabic: number words and the letter wāw from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getNumber } from "@/lib/content/glossary";

const ONES = getNumber("n5");
const TENS = getNumber("n20");
const WAW = getLetter("waw")?.char ?? "";
const TOTAL = getNumber("n25");

export const onesThenTens: DiagramDef = {
  labels: ["ones", "tens"],
  Component: ({ label }) => (
    <DiagramSvg>
      <rect x="590" y="70" width="270" height="170" rx="26" className="dg-ln dg-st-a dg-fill-paper" />
      <SvgArabicText text={ONES?.word ?? ""} x={725} y={155} size={110} />
      <SvgArabicText text={WAW} x={520} y={155} size={110} />
      <rect x="140" y="70" width="300" height="170" rx="26" className="dg-ln dg-st-b dg-fill-paper" />
      <SvgArabicText text={TENS?.word ?? ""} x={290} y={155} size={110} />
      <text x="725" y="295" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-a">
        {ONES?.value}
      </text>
      <text x="725" y="355" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("ones")}
      </text>
      <text x="290" y="295" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-b">
        {TENS?.value}
      </text>
      <text x="290" y="355" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("tens")}
      </text>
      <path d="M725 385 L560 440" className="dg-ln-thin dg-st-muted" />
      <path d="M290 385 L440 440" className="dg-ln-thin dg-st-muted" />
      <text x="500" y="470" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg">
        {TOTAL?.value}
      </text>
    </DiagramSvg>
  ),
};
