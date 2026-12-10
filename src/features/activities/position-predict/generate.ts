import type { Letter, LetterPosition, WordEntry } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { analyzeText, toRenderClusters } from "@/lib/arabic/shaping";
import { getAvailablePositions } from "@/lib/content/letters";
import { getWords } from "@/lib/content/words";
import { itemKey } from "@/lib/progress/item-keys";
import { pickSequence } from "@/features/activities/generators/sequence";
import type { QuestionBase } from "@/features/activities/types";

export interface PositionPredictQuestion extends QuestionBase {
  word: WordEntry;
  letter: Letter;
  /** Render-cluster id (`ShapedLetter.index`) of the masked slot. */
  slotIndex: number;
  /** The form the letter really takes in this slot. */
  position: LetterPosition;
  /** Every form the letter has (the answer options). */
  choices: LetterPosition[];
}

interface Slot {
  word: WordEntry;
  letter: Letter;
  slotIndex: number;
  position: LetterPosition;
}

/** Maskable slots: single-unit clusters of letters that have more than one form. */
const slotsOf = (word: WordEntry): Slot[] =>
  toRenderClusters(analyzeText(word.ar)).flatMap((cluster) => {
    const unit = cluster[0];
    if (cluster.length !== 1 || !unit.letter || getAvailablePositions(unit.letter).length < 2) return [];
    return [{ word, letter: unit.letter, slotIndex: unit.index, position: unit.position }];
  });

export const generatePositionPredict = (
  wordIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): PositionPredictQuestion[] => {
  const slots = getWords(wordIds).flatMap(slotsOf);
  return pickSequence(
    slots,
    rounds,
    (s) => `${s.word.id}:${s.slotIndex}`,
    (s) => itemKey(ItemKind.Letter, s.letter.id, s.position),
  ).map((slot, i) => ({
    id: `${i}-${slot.word.id}-${slot.slotIndex}`,
    itemKey: itemKey(ItemKind.Letter, slot.letter.id, slot.position),
    ...slot,
    choices: getAvailablePositions(slot.letter),
  }));
};
