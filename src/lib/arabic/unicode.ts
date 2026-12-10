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

const ARABIC_BLOCK_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x0600, 0x06ff],
  [0x0750, 0x077f],
  [0xfb50, 0xfdff],
  [0xfe70, 0xfeff],
];

const inRanges = (cp: number, ranges: ReadonlyArray<readonly [number, number]>) =>
  ranges.some(([lo, hi]) => cp >= lo && cp <= hi);

export const isCombiningMark = (ch: string): boolean => {
  const cp = ch.codePointAt(0);
  return cp !== undefined && inRanges(cp, COMBINING_MARK_RANGES);
};

export const isArabicChar = (ch: string): boolean => {
  const cp = ch.codePointAt(0);
  return cp !== undefined && inRanges(cp, ARABIC_BLOCK_RANGES);
};

export const containsArabic = (text: string): boolean => [...text].some(isArabicChar);

/** Remove all harakat / combining marks (and tatweel) → plain skeleton text. */
export const stripDiacritics = (text: string): string =>
  [...text].filter((ch) => !isCombiningMark(ch) && ch !== TATWEEL).join("");

export const hexToChar = (hex: string): string => String.fromCodePoint(parseInt(hex, 16));
