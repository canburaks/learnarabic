import type { Difficulty, ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { choiceCountFor, resolveDifficulty } from "@/features/activities/shared/difficulty";
import { type ListenItem, listenPoolFor, resolveListenItem } from "@/features/activities/listen-pick/items";
import type { QuestionBase } from "@/features/activities/types";

export interface ListenPickQuestion extends QuestionBase {
  target: ListenItem;
  choices: ListenItem[];
}

export const generateListenPick = (
  kind: ItemKind,
  itemIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): ListenPickQuestion[] => {
  const items = itemIds.map((id) => resolveListenItem(kind, id)).filter((i): i is ListenItem => Boolean(i));
  // Choices are Arabic strings: ids and spellings must both be unique.
  const pool = [...new Map(listenPoolFor(kind).map((i) => [i.arabic, i])).values()];
  if (items.length === 0 || pool.length < 2) return [];
  const wanted = Math.min(choiceCountFor(resolveDifficulty(difficulty)), pool.length);

  return pickSequence(
    items,
    rounds,
    (i) => i.id,
    (i) => itemKey(kind, i.id),
  ).map((target, idx) => ({
    id: `${idx}-${target.id}`,
    itemKey: itemKey(kind, target.id),
    target,
    choices: shuffle([target, ...pickDistractors(target, pool, wanted - 1, () => false, (a, b) => a.id === b.id || a.arabic === b.arabic)]),
  }));
};
