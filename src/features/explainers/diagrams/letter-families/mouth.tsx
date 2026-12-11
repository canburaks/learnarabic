/**
 * Schematic side view of the mouth and throat, facing left (lips on the left).
 * Shared by the articulation diagrams: outline + tongue + labelled callouts.
 */
import { SvgArabicText } from "@/components/arabic/svg-arabic-text";

export type Role = "a" | "b";
export type Point = readonly [number, number];

/** The mouth is drawn at full size, then shrunk and moved left to leave a column for the labels. */
const MOUTH_SCALE = 0.8;
const MOUTH_SHIFT: Point = [-10, 40];
export const MOUTH_TRANSFORM = `translate(${MOUTH_SHIFT[0]} ${MOUTH_SHIFT[1]}) scale(${MOUTH_SCALE})`;
/** Mouth-space point -> diagram space (for markers and leaders drawn outside the mouth group). */
export const at = ([x, y]: Point): Point => [x * MOUTH_SCALE + MOUTH_SHIFT[0], y * MOUTH_SCALE + MOUTH_SHIFT[1]];

/** Points on the outline where sounds are made. */
export const PLACE = {
  ridge: [278, 243],
  softPalate: [548, 238],
  uvula: [604, 322],
  throat: [655, 372],
  voiceBox: [655, 456],
} as const satisfies Record<string, Point>;

export const TONGUE_REST =
  "M250 345 C300 320 390 312 455 318 C520 324 585 350 612 410 L618 500 L270 500 C235 450 230 390 250 345 Z";
/** Top contour of the same tongue when the sound is a plain (non-emphatic) one. */
export const TONGUE_PLAIN_TOP = "M268 268 C300 300 380 315 455 322 C520 328 585 355 612 410";
/** Emphatic: tip as before, back raised towards the soft palate, root pulled towards the throat wall. */
export const TONGUE_EMPHATIC_TOP =
  "M268 268 C310 300 340 330 400 300 C450 262 540 262 585 322 C610 360 620 400 624 440";
export const TONGUE_EMPHATIC =
  "M268 268 C310 300 340 330 400 300 C450 262 540 262 585 322 C610 360 620 400 624 440 L624 500 L270 500 C235 450 230 340 268 268 Z";

/** Static outline: lips, teeth, palate, uvula, throat wall, jaw. Tongue is drawn by the caller. */
export function MouthOutline({ tongue }: { tongue?: string }) {
  return (
    <g transform={MOUTH_TRANSFORM}>
      {tongue && <path d={tongue} className="dg-ln dg-fill-soft" />}
      <path d="M140 200 Q122 240 150 268 Q172 282 204 272" className="dg-ln" />
      <path d="M140 322 Q122 350 150 372 Q172 386 214 374" className="dg-ln" />
      <path d="M150 372 Q175 440 262 500" className="dg-ln" />
      <rect x="206" y="240" width="34" height="58" rx="10" className="dg-ln dg-fill-paper" />
      <rect x="214" y="318" width="32" height="50" rx="10" className="dg-ln dg-fill-paper" />
      <path d="M240 252 L266 248 Q290 236 320 228 C390 196 480 188 535 228 Q565 250 590 262" className="dg-ln" />
      <ellipse cx="604" cy="292" rx="15" ry="30" className="dg-ln dg-fill-paper" />
      <path d="M655 262 V500" className="dg-ln-bold" />
    </g>
  );
}

interface CalloutProps {
  /** Spot on the outline, in mouth space. */
  at: Point;
  /** Where the leader line ends, in diagram space. */
  to: Point;
  /** Row anchor in diagram space: the letter's centre, or the label's start when there is no letter. */
  row: Point;
  role: Role;
  text: string;
  /** Arabic letter shown to the left of the label (from content). */
  char?: string;
}

const STROKE = { a: "dg-st-a", b: "dg-st-b" } as const;
const FILL = { a: "dg-fill-a", b: "dg-fill-b" } as const;
const LBL = { a: "dg-lbl-a", b: "dg-lbl-b" } as const;
const LETTER_GAP = 52;

/** One row: marker on the outline, leader line, Arabic letter, then the place name to its right. */
export function Callout({ at: spot, to, row, role, text, char }: CalloutProps) {
  const [mx, my] = at(spot);
  const [rx, ry] = row;
  return (
    <g>
      <path d={`M${mx} ${my} L${to[0]} ${to[1]}`} className={`dg-ln-thin ${STROKE[role]}`} />
      <circle cx={mx} cy={my} r="14" className={`dg-ln-thin ${FILL[role]}`} />
      {char && <SvgArabicText text={char} x={rx} y={ry - 6} size={84} className={FILL[role]} />}
      <text x={char ? rx + LETTER_GAP : rx} y={ry} textAnchor="start" dy="0.35em" className={`dg-lbl ${LBL[role]}`}>
        {text}
      </text>
    </g>
  );
}
