/**
 * decide-fork: ال plus a question mark forks into a sun word (lam silent) and a moon word (lam heard).
 * Labels: question, sun, moon. Arabic: "ash-shay" and "al-ain" from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const SUN_WORD = getWord("r-ash-shay")?.ar ?? "";
const MOON_WORD = getWord("r-al-ain")?.ar ?? "";
const ARTICLE = SUN_WORD.slice(0, 2);

export const decideFork: DiagramDef = {
  labels: ["question", "sun", "moon"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-sun-moon-decide-fork"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M1 1 L9 5 L1 9 Z" className="dg-fill-ink" />
        </marker>
      </defs>
      <rect x="300" y="60" width="400" height="130" rx="26" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={ARTICLE} x={590} y={125} size={100} />
      <text x="440" y="130" textAnchor="middle" dy="0.35em" className="dg-lbl-lg dg-lbl dg-lbl-muted">
        ?
      </text>
      <text x="500" y="262" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-muted dg-lbl-plain">
        {label("question")}
      </text>
      <path
        d="M440 190 C 400 250, 290 250, 260 300"
        className="dg-ln dg-st-muted"
        markerEnd="url(#arr-sun-moon-decide-fork)"
      />
      <path
        d="M560 190 C 600 250, 710 250, 740 300"
        className="dg-ln dg-st-muted"
        markerEnd="url(#arr-sun-moon-decide-fork)"
      />
      <rect x="70" y="305" width="380" height="205" rx="26" className="dg-ln dg-st-c dg-fill-paper" />
      <SvgArabicText text={SUN_WORD} x={260} y={350} size={105} />
      <text x="260" y="476" textAnchor="middle" dy="0.35em" className="dg-lbl">
        {label("sun")}
      </text>
      <rect x="550" y="305" width="380" height="205" rx="26" className="dg-ln dg-st-a dg-fill-paper" />
      <SvgArabicText text={MOON_WORD} x={740} y={350} size={105} />
      <text x="740" y="476" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("moon")}
      </text>
    </DiagramSvg>
  ),
};
