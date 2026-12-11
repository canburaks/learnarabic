/**
 * written-spoken: the written MSA word next to the way it is said in Gulf Arabic.
 * Labels: written, spoken, said. Arabic: "qahwa" from content; "said" is the locale's Latin spelling.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getWord } from "@/lib/content/words";

const WORD = getWord("r-qahwa")?.ar ?? "";

export const writtenSpoken: DiagramDef = {
  labels: ["written", "spoken", "said"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-survival-phrases-written-spoken"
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
      <rect x="60" y="130" width="400" height="250" rx="28" className="dg-ln dg-fill-paper" />
      <SvgArabicText text={WORD} x={260} y={255} size={170} />
      <rect x="540" y="130" width="400" height="250" rx="28" className="dg-ln dg-st-a dg-fill-soft" />
      <text x="740" y="255" textAnchor="middle" dy="0.35em" className="dg-lbl-lg dg-lbl dg-lbl-plain">
        {label("said")}
      </text>
      <path d="M475 255 H525" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-survival-phrases-written-spoken)" />
      <text x="260" y="450" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("written")}
      </text>
      <text x="740" y="450" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("spoken")}
      </text>
    </DiagramSvg>
  ),
};
