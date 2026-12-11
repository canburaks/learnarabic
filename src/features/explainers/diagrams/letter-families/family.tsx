/**
 * Shape families: one shared body, the dots decide the letter. Each letter is drawn in a form
 * where the bodies match, with a "dot map" beneath it (body bar + dots in the accent colour).
 * Dot count and position come from letters.json. Labels: body, dots.
 */
import type { DiagramDef } from "@/features/explainers/types";
import { DiagramSvg } from "@/features/explainers/diagram-svg";
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";
import { getLetter } from "@/lib/content/letters";
import { contextualForm } from "@/lib/arabic/shaping";
import { DotPosition, LetterPosition } from "@/types/content";

const GAP = 250;
const DOT_RADIUS = 15;
const BAR_Y = 410;
const DOT_ABOVE_Y = 370;
const DOT_BELOW_Y = 452;
const DOT_SPREAD = 26;

/** Centres of the dots of one letter, drawn around the map's body bar. */
const dotCentres = (count: number, position: DotPosition, cx: number): Array<[number, number]> => {
  if (position === DotPosition.None || count === 0) return [];
  const y = position === DotPosition.Below ? DOT_BELOW_Y : DOT_ABOVE_Y;
  if (count === 1) return [[cx, y]];
  if (count === 2)
    return [
      [cx - DOT_SPREAD, y],
      [cx + DOT_SPREAD, y],
    ];
  return [
    [cx - DOT_SPREAD, y + 14],
    [cx + DOT_SPREAD, y + 14],
    [cx, y - 20],
  ];
};

const family = (letterIds: readonly string[], form: LetterPosition): DiagramDef => ({
  labels: ["body", "dots"],
  Component: ({ label }) => {
    const letters = letterIds.map((id) => getLetter(id)).filter((l) => l !== undefined);
    const gap = letters.length === 2 ? 300 : GAP;
    // First letter on the right: the course lists letters in reading order (right to left).
    const centres = letters.map((_, i) => 500 + ((letters.length - 1) / 2 - i) * gap);
    const left = Math.min(...centres) - 100;
    const right = Math.max(...centres) + 100;
    return (
      <DiagramSvg>
        {letters.map((letter, i) => (
          <g key={letter.id}>
            <SvgArabicText text={contextualForm(letter.char, form)} x={centres[i]} y={135} size={190} />
            <path d={`M${centres[i] - 55} ${BAR_Y} H${centres[i] + 55}`} className="dg-ln-bold dg-st-muted" />
            {dotCentres(letter.dots.count, letter.dots.position, centres[i]).map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={DOT_RADIUS} className="dg-fill-a" />
            ))}
          </g>
        ))}
        <path d={`M${left} 250 V264 H${right} V250`} className="dg-ln-thin dg-st-muted" />
        <text x="500" y="304" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-muted">
          {label("body")}
        </text>
        <text x="500" y="494" textAnchor="middle" dy="0.35em" className="dg-lbl dg-lbl-a">
          {label("dots")}
        </text>
      </DiagramSvg>
    );
  },
});

export const familyBaTaTha = family(["ba", "ta", "tha"], LetterPosition.Initial);
export const familyDalDhal = family(["dal", "dhal"], LetterPosition.Isolated);
export const familySinShin = family(["sin", "shin"], LetterPosition.Initial);
export const familyTtaZza = family(["tta", "zza"], LetterPosition.Initial);
export const familyFaQaf = family(["fa", "qaf"], LetterPosition.Initial);
