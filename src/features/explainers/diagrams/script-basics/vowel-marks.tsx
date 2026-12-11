/**
 * vowel-marks: one bare consonant, then the same letter with each short-vowel mark and its sound.
 * Labels: consonant, above, below. Arabic: bā' and the fatḥa / kasra / ḍamma samples from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getDiacritic } from "@/lib/content/glossary";

const BA = getLetter("ba");
const SOUND = (id: string) => (BA?.translit ?? "") + (getDiacritic(id)?.sound ?? "");
const MARKS = [
  { id: "fatha", x: 450, place: "above" },
  { id: "kasra", x: 640, place: "below" },
  { id: "damma", x: 830, place: "above" },
] as const;

export const vowelMarks: DiagramDef = {
  labels: ["consonant", "above", "below"],
  Component: ({ label }) => (
    <DiagramSvg>
      <defs>
        <marker
          id="arr-script-basics-vowel-marks"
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
      <SvgArabicText text={BA?.char ?? ""} x={160} y={170} size={170} />
      <text x="160" y="350" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-muted">
        {label("consonant")}
      </text>
      <path d="M250 170 H335" className="dg-ln-bold dg-st-a" markerEnd="url(#arr-script-basics-vowel-marks)" />
      {MARKS.map((m) => (
        <g key={m.id}>
          <SvgArabicText text={getDiacritic(m.id)?.sample ?? ""} x={m.x} y={170} size={170} />
          <text x={m.x} y="350" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-plain dg-lbl-a">
            {SOUND(m.id)}
          </text>
          <text x={m.x} y="430" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-sm dg-lbl-b">
            {label(m.place)}
          </text>
        </g>
      ))}
    </DiagramSvg>
  ),
};
