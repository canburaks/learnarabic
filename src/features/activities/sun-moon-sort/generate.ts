import type { Letter, WordEntry } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { analyzeLetters } from "@/lib/arabic/shaping";
import { getWords } from "@/lib/content/words";
import { itemKey } from "@/lib/progress/item-keys";
import { pickSequence } from "@/features/activities/generators/sequence";
import { DEFINITE_ARTICLE, LETTER_AFTER_ARTICLE_INDEX } from "@/features/activities/shared/constants";
import type { QuestionBase } from "@/features/activities/types";

export const SunMoonBin = {
  Sun: "sun",
  Moon: "moon",
} as const;
export type SunMoonBin = (typeof SunMoonBin)[keyof typeof SunMoonBin];

export interface SunMoonQuestion extends QuestionBase {
  word: WordEntry;
  /** The letter right after ال — it decides the bin. */
  letter: Letter;
  answer: SunMoonBin;
}

const articleLetterOf = (word: WordEntry): Letter | undefined =>
  word.ar.startsWith(DEFINITE_ARTICLE) && word.ar.length > DEFINITE_ARTICLE.length
    ? analyzeLetters(word.ar)[LETTER_AFTER_ARTICLE_INDEX]?.letter
    : undefined;

export const generateSunMoonSort = (
  wordIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): SunMoonQuestion[] => {
  const entries = getWords(wordIds).flatMap((word) => {
    const letter = articleLetterOf(word);
    return letter ? [{ word, letter }] : [];
  });
  return pickSequence(
    entries,
    rounds,
    (e) => e.word.id,
    (e) => itemKey(ItemKind.Word, e.word.id),
  ).map(({ word, letter }, i) => ({
    id: `${i}-${word.id}`,
    itemKey: itemKey(ItemKind.Word, word.id),
    word,
    letter,
    answer: letter.isSunLetter ? SunMoonBin.Sun : SunMoonBin.Moon,
  }));
};
