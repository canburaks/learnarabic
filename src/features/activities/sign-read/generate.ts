import type { WordEntry } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import type { Difficulty } from "@/types/content";
import { getWords } from "@/lib/content/words";
import { itemKey } from "@/lib/progress/item-keys";
import { sample, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { choiceCountFor, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { QuestionBase } from "@/features/activities/types";

/** Mastery variant: reading without harakat is tracked apart from voweled word mastery. */
export const UNVOWELED_VARIANT = "unvoweled";

export interface SignReadQuestion extends QuestionBase {
  word: WordEntry;
  /** Words whose meanings are offered (correct one included), shuffled. */
  choices: WordEntry[];
}

/** Two words printed with the same English line (مخرج / خروج = "Exit") are synonyms, never distractors. */
const isSameSign = (a: WordEntry, b: WordEntry): boolean =>
  Boolean(a.signEn && b.signEn && a.signEn.toLowerCase() === b.signEn.toLowerCase());

export const generateSignRead = (
  wordIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): SignReadQuestion[] => {
  const words = getWords(wordIds);
  if (words.length < 2) return [];
  const wanted = Math.min(choiceCountFor(resolveDifficulty(difficulty)), words.length);
  const key = (w: WordEntry) => itemKey(ItemKind.Word, w.id, UNVOWELED_VARIANT);
  return pickSequence(words, rounds, (w) => w.id, key).map((word, i) => ({
    id: `${i}-${word.id}`,
    itemKey: key(word),
    word,
    choices: shuffle([
      word,
      ...sample(
        words.filter((w) => w.id !== word.id && !isSameSign(w, word)),
        wanted - 1,
      ),
    ]),
  }));
};
