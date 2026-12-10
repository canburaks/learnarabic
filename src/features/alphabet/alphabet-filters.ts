import type { Letter, LetterPosition } from "@/types/content";
import { LetterPosition as Pos } from "@/types/content";
import { isNonConnector } from "@/lib/content/letters";

export const AlphabetFilter = {
  All: "all",
  NonConnectors: "nonConnectors",
  Sun: "sun",
  Moon: "moon",
  Family: "family",
} as const;
export type AlphabetFilter = (typeof AlphabetFilter)[keyof typeof AlphabetFilter];

export const matchesFilter = (letter: Letter, filter: AlphabetFilter, familyId: string): boolean => {
  switch (filter) {
    case AlphabetFilter.NonConnectors:
      return isNonConnector(letter);
    case AlphabetFilter.Sun:
      return letter.isSunLetter;
    case AlphabetFilter.Moon:
      return letter.isCore && !letter.isSunLetter;
    case AlphabetFilter.Family:
      return letter.family === familyId;
    default:
      return true;
  }
};

export interface ResolvedForm {
  position: LetterPosition;
  /** true when the letter has no such form and shows what it looks like there instead. */
  isFallback: boolean;
}

/**
 * The form a letter actually shows at `wanted`. Letters that cannot join forward have no
 * initial/medial form: at the start of a word they look isolated, in the middle they look final.
 */
export const resolveForm = (letter: Letter, wanted: LetterPosition): ResolvedForm => {
  if (letter.forms[wanted]) return { position: wanted, isFallback: false };
  const position = wanted === Pos.Medial && letter.forms[Pos.Final] ? Pos.Final : Pos.Isolated;
  return { position, isFallback: true };
};
