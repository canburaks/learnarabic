import type { Letter, WordEntry } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { analyzeText, toRenderClusters } from "@/lib/arabic/shaping";
import { getLetter } from "@/lib/content/letters";
import { getWords } from "@/lib/content/words";
import { itemKey } from "@/lib/progress/item-keys";
import { sample } from "@/features/activities/generators/random";
import type { QuestionBase } from "@/features/activities/types";

export interface FindLetterQuestion extends QuestionBase {
  letter: Letter;
  word: WordEntry;
  /** Render-cluster ids (`ShapedLetter.index` of the cluster's first unit) that hold the letter. */
  targetIndexes: number[];
}

/** Cluster ids of `text` that contain `letterId` (lam-alif counts as one tappable cluster). */
export const findTargetClusters = (text: string, letterId: string): number[] =>
  toRenderClusters(analyzeText(text))
    .filter((cluster) => cluster.some((u) => u.letter?.id === letterId))
    .map((cluster) => cluster[0].index);

export const generateFindLetter = (
  letterId: string,
  wordIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): FindLetterQuestion[] => {
  const letter = getLetter(letterId);
  if (!letter) return [];
  const usable = getWords(wordIds)
    .map((word) => ({ word, targetIndexes: findTargetClusters(word.ar, letterId) }))
    .filter((entry) => entry.targetIndexes.length > 0);
  return sample(usable, rounds).map(({ word, targetIndexes }, i) => ({
    id: `${i}-${word.id}`,
    itemKey: itemKey(ItemKind.Letter, letter.id),
    letter,
    word,
    targetIndexes,
  }));
};
