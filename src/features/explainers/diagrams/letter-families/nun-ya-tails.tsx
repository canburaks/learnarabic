/**
 * nun-ya-tails: nūn and yā' share the bā' tooth at the start (same body, dots decide);
 * isolated they split into a bowl and a tail. Labels: start, isolated.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { LetterPosition } from "@/types/content";

const NUN = getLetter("nun")?.char ?? "";
const YA = getLetter("ya")?.char ?? "";
const COLUMNS = [760, 500] as const;
const ROWS = [
  { y: 160, form: LetterPosition.Initial },
  { y: 372, form: LetterPosition.Isolated },
] as const;

export const nunYaTails: DiagramDef = {
  labels: ["start", "isolated"],
  Component: ({ label }) => (
    <DiagramSvg>
      <rect x="370" y="65" width="500" height="185" rx="28" className="dg-ln dg-st-a dg-fill-soft" />
      <rect x="370" y="280" width="500" height="215" rx="28" className="dg-ln dg-st-b dg-fill-paper" />
      {ROWS.map((row) =>
        [NUN, YA].map((char, i) => (
          <SvgArabicText
            key={`${row.form}-${i}`}
            text={contextualForm(char, row.form)}
            x={COLUMNS[i]}
            y={row.y}
            size={170}
          />
        )),
      )}
      <text x="70" y="160" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("start")}
      </text>
      <text x="70" y="388" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("isolated")}
      </text>
    </DiagramSvg>
  ),
};
