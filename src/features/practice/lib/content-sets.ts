import type { Letter, WordEntry } from "@/types/content";
import { analyzeLetters } from "@/lib/arabic/shaping";
import { getAllWords } from "@/lib/content/words";
import { getCoreLetters } from "@/lib/content/letters";
import { DEFINITE_ARTICLE } from "@/features/activities/shared/constants";
import { findTargetClusters } from "@/features/activities/find-letter/generate";

/** Core letter families in alphabet order (each: its core letters). */
export const getFamilyGroups = (): Array<{ family: string; letters: Letter[] }> => {
  const groups = new Map<string, Letter[]>();
  for (const letter of getCoreLetters()) {
    groups.set(letter.family, [...(groups.get(letter.family) ?? []), letter]);
  }
  return [...groups].map(([family, letters]) => ({ family, letters }));
};

/** Words made only of the selected letters (non-core signs such as hamza never block a word). */
export const wordsWithinLetters = (letterIds: readonly string[]): WordEntry[] => {
  const allowed = new Set(letterIds);
  return getAllWords().filter((word) => {
    const units = analyzeLetters(word.ar);
    return units.length > 0 && units.every((u) => !u.letter || !u.letter.isCore || allowed.has(u.letter.id));
  });
};

export const wordsContainingLetter = (letterId: string): WordEntry[] =>
  getAllWords().filter((word) => findTargetClusters(word.ar, letterId).length > 0);

export const sunMoonWords = (): WordEntry[] =>
  getAllWords().filter((word) => word.ar.startsWith(DEFINITE_ARTICLE) && word.ar.length > DEFINITE_ARTICLE.length);
