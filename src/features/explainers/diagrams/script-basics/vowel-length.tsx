/**
 * vowel-length: a short syllable (mark only) and a long one (mark plus a lengthening letter),
 * each with a bar showing one beat versus two beats.
 * Labels: short, long. Arabic: bā', fatḥa and alif from content.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { getDiacritic } from "@/lib/content/glossary";

const SHORT = getDiacritic("fatha")?.sample ?? "";
const ALIF = getLetter("alif");
const LONG = SHORT + (ALIF?.char ?? "");
const SOUND_SHORT = (getLetter("ba")?.translit ?? "") + (getDiacritic("fatha")?.sound ?? "");
const SOUND_LONG = (getLetter("ba")?.translit ?? "") + (ALIF?.translit ?? "");

export const vowelLength: DiagramDef = {
  labels: ["short", "long"],
  Component: ({ label }) => (
    <DiagramSvg>
      <SvgArabicText text={SHORT} x={290} y={150} size={170} />
      <text x="110" y="150" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-plain dg-lbl-muted">
        {SOUND_SHORT}
      </text>
      <rect x="450" y="120" width="140" height="60" rx="14" className="dg-ln dg-st-a dg-fill-soft" />
      <text x="610" y="150" textAnchor="start" dy="0.35em" className="dg-lbl dg-lbl-a">
        {label("short")}
      </text>
      <SvgArabicText text={LONG} x={290} y={370} size={170} />
      <text x="110" y="370" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-plain dg-lbl-muted">
        {SOUND_LONG}
      </text>
      <rect x="450" y="340" width="140" height="60" rx="14" className="dg-ln dg-st-b dg-fill-soft" />
      <rect x="590" y="340" width="140" height="60" rx="14" className="dg-ln dg-st-b dg-fill-soft" />
      <text x="750" y="370" textAnchor="start" dy="0.35em" className="dg-lbl dg-lbl-b">
        {label("long")}
      </text>
    </DiagramSvg>
  ),
};
