import type { Difficulty, NumberItem } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAllNumbers, getNumbers } from "@/lib/content/glossary";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, pickOne, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { ActivityConfig } from "@/features/activities/shared/constants";
import { choiceCountFor, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { QuestionBase } from "@/features/activities/types";

/** What is shown (prompt) and what has to be picked (answer). */
export const NumberMatchMode = {
  DigitsToValue: "digits-to-value",
  DigitsToWord: "digits-to-word",
  WordToDigits: "word-to-digits",
  ValueToDigits: "value-to-digits",
} as const;
export type NumberMatchMode = (typeof NumberMatchMode)[keyof typeof NumberMatchMode];

export interface NumberMatchQuestion extends QuestionBase {
  mode: NumberMatchMode;
  target: NumberItem;
  choices: NumberItem[];
}

const modesFor = (item: NumberItem): NumberMatchMode[] =>
  item.word
    ? Object.values(NumberMatchMode)
    : [NumberMatchMode.DigitsToValue, NumberMatchMode.ValueToDigits];

export const generateNumberMatch = (
  numberIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): NumberMatchQuestion[] => {
  const items = getNumbers(numberIds);
  const pool = getAllNumbers();
  if (items.length === 0 || pool.length < 2) return [];
  const wanted = Math.min(choiceCountFor(resolveDifficulty(difficulty)), pool.length);
  const isNear = (a: NumberItem, b: NumberItem) => Math.abs(a.value - b.value) <= ActivityConfig.numberNeighbourSpan;

  return pickSequence(
    items,
    rounds,
    (n) => n.id,
    (n) => itemKey(ItemKind.Number, n.id),
  ).map((target, i) => ({
    id: `${i}-${target.id}`,
    itemKey: itemKey(ItemKind.Number, target.id),
    mode: pickOne(modesFor(target)),
    target,
    choices: shuffle([target, ...pickDistractors(target, pool, wanted - 1, isNear, (a, b) => a.id === b.id)]),
  }));
};
