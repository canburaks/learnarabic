/**
 * Arabic contextual-shaping analysis.
 *
 * Computes, for every base letter in a string, which positional form it takes
 * (isolated / initial / medial / final) using the Unicode joining rules:
 *
 *   joinsPrev = prev exists ∧ prev is dual-joining ∧ current joins on its right side
 *   joinsNext = next exists ∧ current is dual-joining ∧ next joins on its right side
 *
 *   joinsPrev ∧ joinsNext → medial · joinsPrev → final · joinsNext → initial · else isolated
 *
 * Combining marks (harakat) are transparent: they attach to the preceding letter.
 * Any non-Arabic character (space, punctuation, digit) breaks the word.
 */
import type { Letter, LetterPosition } from "@/types/content";
import { JoiningType, LetterPosition as Pos } from "@/types/content";
import { getLetterByChar } from "@/lib/content/letters";
import { isCombiningMark, TATWEEL, ZWJ, hexToChar } from "@/lib/arabic/unicode";

export interface ShapedLetter {
  /** Index of this unit in the analysed array. */
  index: number;
  /** Base character (one code point). */
  base: string;
  /** Combining marks attached to the base (in source order). */
  marks: string;
  /** base + marks, as written. */
  text: string;
  letter?: Letter;
  joining: JoiningType;
  joinsPrev: boolean;
  joinsNext: boolean;
  position: LetterPosition;
  /** true when this is a lam immediately followed by an alif (rendered as the لا ligature). */
  startsLamAlif: boolean;
  /** true when this alif closes a lam-alif ligature. */
  endsLamAlif: boolean;
  /** Is this an Arabic letter at all (vs. space/punctuation)? */
  isLetter: boolean;
}

const LAM = "ل";
const ALIF_VARIANTS = new Set(["ا", "أ", "إ", "آ"]);

const joiningOf = (base: string, letter?: Letter): JoiningType => {
  if (base === TATWEEL) return JoiningType.Dual;
  return letter?.joining ?? JoiningType.None;
};

const canJoinNext = (j: JoiningType) => j === JoiningType.Dual;
const canJoinPrev = (j: JoiningType) => j === JoiningType.Dual || j === JoiningType.Right;

const positionFrom = (joinsPrev: boolean, joinsNext: boolean): LetterPosition => {
  if (joinsPrev && joinsNext) return Pos.Medial;
  if (joinsPrev) return Pos.Final;
  if (joinsNext) return Pos.Initial;
  return Pos.Isolated;
};

/** Split text into base units with their trailing combining marks. */
const clusterize = (text: string): Array<{ base: string; marks: string }> => {
  const units: Array<{ base: string; marks: string }> = [];
  for (const ch of text) {
    if (isCombiningMark(ch) && units.length > 0) {
      units[units.length - 1].marks += ch;
    } else {
      units.push({ base: ch, marks: "" });
    }
  }
  return units;
};

export const analyzeText = (text: string): ShapedLetter[] => {
  const units = clusterize(text.normalize("NFC"));
  const draft = units.map(({ base, marks }, index) => {
    const letter = getLetterByChar(base);
    const joining = joiningOf(base, letter);
    const isLetter = Boolean(letter) || base === TATWEEL;
    return { index, base, marks, text: base + marks, letter, joining, isLetter };
  });

  return draft.map((u, i) => {
    const prev = draft[i - 1];
    const next = draft[i + 1];
    const joinsPrev =
      u.isLetter && Boolean(prev?.isLetter) && canJoinNext(prev!.joining) && canJoinPrev(u.joining);
    const joinsNext =
      u.isLetter && Boolean(next?.isLetter) && canJoinNext(u.joining) && canJoinPrev(next!.joining);
    const startsLamAlif = u.base === LAM && Boolean(next) && ALIF_VARIANTS.has(next!.base);
    const endsLamAlif = ALIF_VARIANTS.has(u.base) && prev?.base === LAM;
    return {
      ...u,
      joinsPrev,
      joinsNext,
      position: positionFrom(joinsPrev, joinsNext),
      startsLamAlif,
      endsLamAlif,
    };
  });
};

/** Only the Arabic letters of the analysis (drops spaces / punctuation). */
export const analyzeLetters = (text: string): ShapedLetter[] =>
  analyzeText(text).filter((u) => u.isLetter && u.base !== TATWEEL);

/** Positions at which `letterId` occurs in `text`. */
export const findLetterPositions = (text: string, letterId: string): LetterPosition[] =>
  analyzeLetters(text)
    .filter((u) => u.letter?.id === letterId)
    .map((u) => u.position);

/**
 * Render a single letter in a given positional form using zero-width joiners.
 * This lets the browser's shaping engine (with the real font) draw the form,
 * which is more faithful than presentation-form code points.
 */
export const contextualForm = (char: string, position: LetterPosition, marks = ""): string => {
  const core = char + marks;
  switch (position) {
    case Pos.Initial:
      return core + ZWJ;
    case Pos.Medial:
      return ZWJ + core + ZWJ;
    case Pos.Final:
      return ZWJ + core;
    default:
      return core;
  }
};

/** Contextual rendering for one analysed unit, preserving its joins. */
export const renderShaped = (u: ShapedLetter): string =>
  contextualForm(u.base, u.position, u.marks);

/**
 * Presentation-form code point character for a letter form (Unicode FE70–FEFF).
 * Used for vector glyph extraction (opentype.js) — NOT for normal text rendering.
 */
export const presentationChar = (letter: Letter, position: LetterPosition): string | undefined => {
  const hex = letter.forms[position];
  return hex ? hexToChar(hex) : undefined;
};

/**
 * Group shaped units into render clusters: lam + alif become one cluster so the
 * mandatory لا ligature is preserved when a word is rendered letter-by-letter.
 */
export const toRenderClusters = (units: ShapedLetter[]): ShapedLetter[][] => {
  const clusters: ShapedLetter[][] = [];
  for (const u of units) {
    if (u.endsLamAlif && clusters.length > 0) {
      clusters[clusters.length - 1].push(u);
    } else {
      clusters.push([u]);
    }
  }
  return clusters;
};

/** Contextual text for a cluster (ZWJ on the outer edges only). */
export const renderCluster = (cluster: ShapedLetter[]): string => {
  const first = cluster[0];
  const last = cluster[cluster.length - 1];
  const inner = cluster.map((u) => u.text).join("");
  return (first.joinsPrev ? ZWJ : "") + inner + (last.joinsNext ? ZWJ : "");
};
