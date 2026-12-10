import lettersFile from "@/content/letters.json";
import type { Letter, LetterPosition } from "@/types/content";
import { JoiningType, LETTER_POSITIONS } from "@/types/content";

const LETTERS = (lettersFile as { letters: Letter[] }).letters
  .slice()
  .sort((a, b) => a.order - b.order);

const BY_ID = new Map(LETTERS.map((l) => [l.id, l]));
/** Single-character letters only (lam-alif is a 2-char ligature). */
const BY_CHAR = new Map(
  LETTERS.filter((l) => [...l.char].length === 1).map((l) => [l.char, l]),
);

export const getAllLetters = (): Letter[] => LETTERS;
export const getCoreLetters = (): Letter[] => LETTERS.filter((l) => l.isCore);
export const getSupplementaryLetters = (): Letter[] => LETTERS.filter((l) => !l.isCore);

export const getLetter = (id: string): Letter | undefined => BY_ID.get(id);
export const requireLetter = (id: string): Letter => {
  const letter = BY_ID.get(id);
  if (!letter) throw new Error(`Unknown letter id: ${id}`);
  return letter;
};
export const getLetterByChar = (ch: string): Letter | undefined => BY_CHAR.get(ch);
export const getLetterIds = (): string[] => LETTERS.map((l) => l.id);

export const getFamilyMembers = (family: string): Letter[] =>
  LETTERS.filter((l) => l.family === family);

/** Positions this letter can actually take (non-connectors have no initial/medial). */
export const getAvailablePositions = (letter: Letter): LetterPosition[] =>
  LETTER_POSITIONS.filter((p) => Boolean(letter.forms[p]));

export const isNonConnector = (letter: Letter): boolean =>
  letter.joining !== JoiningType.Dual;

/** Letters a learner is likely to confuse with this one: same skeleton family + listed look-alikes. */
export const getConfusableLetters = (letter: Letter): Letter[] => {
  const ids = new Set([...getFamilyMembers(letter.family).map((l) => l.id), ...letter.lookalikes]);
  ids.delete(letter.id);
  return [...ids].map((id) => BY_ID.get(id)).filter((l): l is Letter => Boolean(l));
};

/** Structured "what is the difference?" between two letters, for elaborated feedback. */
export interface LetterDifference {
  /** Same skeleton family (differ only by dots/marks). */
  isSameSkeleton: boolean;
  isDotCountDifferent: boolean;
  isDotPositionDifferent: boolean;
  /** One connects forward and the other does not. */
  isJoiningDifferent: boolean;
}

export const describeLetterDifference = (correct: Letter, chosen: Letter): LetterDifference => ({
  isSameSkeleton: correct.family === chosen.family || correct.lookalikes.includes(chosen.id),
  isDotCountDifferent: correct.dots.count !== chosen.dots.count,
  isDotPositionDifferent: correct.dots.position !== chosen.dots.position,
  isJoiningDifferent: isNonConnector(correct) !== isNonConnector(chosen),
});
