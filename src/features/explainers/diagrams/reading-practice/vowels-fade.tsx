/**
 * vowels-fade: the same word with vowel marks (lessons) and without (real signs).
 * Labels: learned, on-signs. Arabic: "matar" voweled / bare from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("r-matar");
const WITH_MARKS = WORD?.voweled ?? "";
const BARE = WORD?.ar ?? "";

export const vowelsFade: DiagramDef = {
  labels: ["learned", "on-signs"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-reading-practice-vowels-fade"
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
      <rect x="560" y="110" width="380" height="230" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={WITH_MARKS} x={750} y={225} size={150} />
      <path d="M540 225 H460" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-reading-practice-vowels-fade)" />
      <rect x="60" y="110" width="380" height="230" rx="28" className="dg-ln dg-st-a dg-fill-soft" />
      <SvgArabicText text={BARE} x={250} y={225} size={150} />
      <text x="750" y="425" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("learned")}
      </text>
      <text x="250" y="425" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("on-signs")}
      </text>
    </DiagramSvg>
  ),
};
