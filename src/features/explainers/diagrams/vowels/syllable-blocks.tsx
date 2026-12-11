/**
 * syllable-blocks: a vowelled word split into numbered syllable blocks, read right to left.
 * Labels: start. Arabic: word "madrasa" from content, cut after each vowel / sukūn.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("madrasa")?.voweled ?? "";
const CHARS = Array.from(WORD);
// مَدْرَسَة = mad · ra · sa: cut after the sukūn and after the fatḥa of ra.
const SYLLABLES = [CHARS.slice(0, 4), CHARS.slice(4, 6), CHARS.slice(6)].map((c) => c.join(""));
const CENTERS = [780, 500, 220];

export const syllableBlocks: DiagramDef = {
  labels: ["start"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-vowels-syllables"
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
      <SvgArabicText text={WORD} x={500} y={160} size={140} />
      {SYLLABLES.map((s, i) => (
        <g key={CENTERS[i]}>
          <rect
            x={CENTERS[i] - 120}
            y="245"
            width="240"
            height="175"
            rx="24"
            className={i === 0 ? "dg-ln-bold dg-st-a dg-fill-paper" : "dg-ln dg-fill-paper"}
          />
          <SvgArabicText text={s} x={CENTERS[i]} y={335} size={120} />
          <circle cx={CENTERS[i] + 100} cy="245" r="30" className="dg-fill-a" />
          <text
            x={CENTERS[i] + 100}
            y="245"
            textAnchor="middle"
            dy="0.35em"
            className="dg-lbl dg-lbl-sm dg-lbl-plain dg-lbl-on-a"
          >
            {i + 1}
          </text>
        </g>
      ))}
      <path d="M880 455 H120" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-vowels-syllables)" />
      <text x="800" y="505" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("start")}
      </text>
    </DiagramSvg>
  ),
};
