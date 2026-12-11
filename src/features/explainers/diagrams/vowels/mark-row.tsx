/**
 * mark-row factory: one consonant (ب) wearing three marks side by side, with the sound each one adds.
 * Used for the three short vowels and the three tanwīn endings. Arabic and sounds come from diacritics.json.
 * Label: one caption above the row (marks can reach far above and below the letter, so no boxes).
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getDiacritic } from "@/lib/content/glossary";

interface MarkRowOptions {
  /** Diacritic ids, left to right. */
  ids: readonly string[];
  /** Printed before the mark's sound ("b" for ba/bi/bu, "-" for -an/-in/-un). */
  prefix: string;
  /** Label key shown above the marks. */
  caption: string;
}

const COL_W = 290;

export const markRow = ({ ids, prefix, caption }: MarkRowOptions): DiagramDef => {
  const left = (1000 - ids.length * COL_W) / 2;
  return {
    labels: [caption],
    Component: ({ label }) => (
      <DiagramSvg>
        <text x="500" y="75" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
          {label(caption)}
        </text>
        {ids.map((id, i) => {
          const d = getDiacritic(id);
          const cx = left + i * COL_W + COL_W / 2;
          return (
            <g key={id}>
              {i > 0 && <path d={`M${cx - COL_W / 2} 140 V520`} className="dg-ln-thin dg-dash dg-st-muted" />}
              <SvgArabicText text={d?.sample ?? ""} x={cx} y={265} size={190} />
              <text x={cx} y="510" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-plain">
                {prefix}
                {d?.sound}
              </text>
            </g>
          );
        })}
      </DiagramSvg>
    ),
  };
};
