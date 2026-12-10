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
