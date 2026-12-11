/**
 * Unicode constants for Arabic script handling.
 * These are code points (data about the script), not UI strings.
 */
export const ZWJ = "‍";
export const TATWEEL = "ـ";

/** Combining marks: harakat, tanwin, shadda, sukun, dagger alif, Quranic marks. */
const COMBINING_MARK_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x0610, 0x061a],
  [0x064b, 0x065f],
  [0x0670, 0x0670],
  [0x06d6, 0x06dc],
  [0x06df, 0x06e8],
  [0x06ea, 0x06ed],
];

const inRanges = (cp: number, ranges: ReadonlyArray<readonly [number, number]>) =>
  ranges.some(([lo, hi]) => cp >= lo && cp <= hi);

export const isCombiningMark = (ch: string): boolean => {
  const cp = ch.codePointAt(0);
  return cp !== undefined && inRanges(cp, COMBINING_MARK_RANGES);
};

/** Remove all harakat / combining marks (and tatweel) → plain skeleton text. */
export const stripDiacritics = (text: string): string =>
  [...text].filter((ch) => !isCombiningMark(ch) && ch !== TATWEEL).join("");

export const hexToChar = (hex: string): string => String.fromCodePoint(parseInt(hex, 16));
