import type { Difficulty, ItemKind } from "@/types/content";
import { ItemKind as Kind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getConfusableLetters, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { choiceCountFor, isEasy, resolveDifficulty } from "@/features/activities/shared/difficulty";
import { type ListenItem, listenPoolFor, resolveListenItem } from "@/features/activities/listen-pick/items";
import type { QuestionBase } from "@/features/activities/types";
import type { Locale } from "@/config/i18n";

export interface ListenPickQuestion extends QuestionBase {
  target: ListenItem;
  choices: ListenItem[];
}

export const generateListenPick = (
  kind: ItemKind,
  itemIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty: Difficulty | undefined,
  locale: Locale,
): ListenPickQuestion[] => {
  const items = itemIds.map((id) => resolveListenItem(kind, id)).filter((i): i is ListenItem => Boolean(i));
  // Choices are Arabic strings: ids and spellings must both be unique.
  const pool = [...new Map(listenPoolFor(kind, locale).map((i) => [i.arabic, i])).values()];
  if (items.length === 0 || pool.length < 2) return [];
  const level = resolveDifficulty(difficulty);
  const wanted = Math.min(choiceCountFor(level), pool.length);
  // Letters (normal / hard): choices are glyphs, so look-alike letters are the lures that teach.
  const isConfusableLetter = (a: ListenItem, b: ListenItem) => {
    const letter = getLetter(b.id);
    return Boolean(letter) && getConfusableLetters(letter!).some((l) => l.id === a.id);
  };
  const isSimilar = kind === Kind.Letter && !isEasy(level) ? isConfusableLetter : () => false;

  return pickSequence(
    items,
    rounds,
    (i) => i.id,
    (i) => itemKey(kind, i.id),
  ).map((target, idx) => ({
    id: `${idx}-${target.id}`,
    itemKey: itemKey(kind, target.id),
    target,
    choices: shuffle([
      target,
      ...pickDistractors(target, pool, wanted - 1, isSimilar, (a, b) => a.id === b.id || a.arabic === b.arabic),
    ]),
  }));
};
