/**
 * article-attach: a bare noun, then the same noun with ال attached (always written joined).
 * Labels: bare, definite. Arabic: "kitab" and "al-kitab" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const BARE = getWord("kitab")?.ar ?? "";
const DEFINITE = getWord("r-al-kitab")?.ar ?? "";
const ARTICLE = DEFINITE.slice(0, 2);

export const articleAttach: DiagramDef = {
  labels: ["bare", "definite"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-sun-moon-article-attach"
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
      <rect x="100" y="60" width="800" height="140" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={BARE} x={680} y={134} size={130} />
      <text x="140" y="130" dy="0.35em" className="dg-lbl dg-lbl-muted dg-lbl-plain">
        {label("bare")}
      </text>
      <path d="M400 218 V352" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-sun-moon-article-attach)" />
      <rect x="450" y="236" width="170" height="110" rx="22" className="dg-ln dg-st-a dg-fill-soft" />
      <SvgArabicText text={ARTICLE} x={535} y={291} size={100} />
      <rect x="100" y="360" width="800" height="140" rx="28" className="dg-ln dg-st-a dg-fill-paper" />
      <SvgArabicText text={DEFINITE} x={680} y={434} size={130} />
      <text x="140" y="430" dy="0.35em" className="dg-lbl dg-lbl-a dg-lbl-plain">
        {label("definite")}
      </text>
    </DiagramSvg>
  ),
};
