/**
 * shadda-timing: a single consonant is one touch; under shadda it is closed, held, then released.
 * Labels: single, doubled. Arabic: ب + fatḥa, and ب + shadda + fatḥa from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getDiacritic } from "@/lib/content/glossary";
import { getLetter } from "@/lib/content/letters";

const BA = getLetter("ba")?.char ?? "";
const SINGLE = getDiacritic("fatha")?.sample ?? "";
const DOUBLED = BA + (getDiacritic("shadda")?.mark ?? "") + (getDiacritic("fatha")?.mark ?? "");

export const shaddaTiming: DiagramDef = {
  labels: ["single", "doubled"],
  Component: ({ label }) => (
    <DiagramSvg>
      <SvgArabicText text={SINGLE} x={210} y={165} size={170} />
      <circle cx="480" cy="175" r="45" className="dg-ln dg-fill-soft" />
      <text x="640" y="175" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("single")}
      </text>
      <path d="M80 270 H920" className="dg-ln-thin dg-dash dg-st-muted" />
      <SvgArabicText text={DOUBLED} x={210} y={410} size={170} />
      <path d="M480 420 H600" className="dg-ln-bold dg-st-b" />
      <circle cx="480" cy="420" r="45" className="dg-ln dg-fill-b" />
      <circle cx="600" cy="420" r="45" className="dg-ln dg-fill-b" />
      <text x="680" y="420" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("doubled")}
      </text>
    </DiagramSvg>
  ),
};
