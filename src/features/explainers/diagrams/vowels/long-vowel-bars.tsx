/**
 * long-vowel-bars: a short vowel lasts one beat, a long vowel (short mark + alif) lasts two.
 * Labels: short, long. Arabic: ب + fatḥa (+ alif) from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getDiacritic } from "@/lib/content/glossary";
import { getLetter } from "@/lib/content/letters";

const SHORT = getDiacritic("fatha")?.sample ?? "";
const LONG = SHORT + (getLetter("alif")?.char ?? "");
const BEAT = 200;
const BAR_X = 380;

export const longVowelBars: DiagramDef = {
  labels: ["short", "long"],
  Component: ({ label }) => (
    <DiagramSvg>
      <SvgArabicText text={SHORT} x={190} y={175} size={190} />
      <rect x={BAR_X} y="145" width={BEAT} height="60" rx="14" className="dg-ln dg-fill-soft" />
      <text x={BAR_X} y="250" dy="0.35em" className="dg-lbl dg-lbl-muted">
        {label("short")}
      </text>
      <SvgArabicText text={LONG} x={190} y={380} size={190} />
      <rect x={BAR_X} y="350" width={BEAT} height="60" rx="14" className="dg-ln dg-fill-soft" />
      <rect x={BAR_X + BEAT} y="350" width={BEAT} height="60" rx="14" className="dg-ln dg-fill-a" />
      <text x={BAR_X + 2 * BEAT + 50} y="380" dy="0.35em" className="dg-lbl dg-lbl-lg dg-lbl-a">
        ×2
      </text>
      <text x={BAR_X} y="455" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("long")}
      </text>
    </DiagramSvg>
  ),
};
