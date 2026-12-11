import type { Letter, WordEntry } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { analyzeLetters } from "@/lib/arabic/shaping";
import { getConfusableLetters, getCoreLetters } from "@/lib/content/letters";
import { getWords } from "@/lib/content/words";
import { itemKey } from "@/lib/progress/item-keys";
import { sample, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { ActivityConfig } from "@/features/activities/shared/constants";
import { isHard, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { Difficulty } from "@/types/content";
import type { QuestionBase } from "@/features/activities/types";

export interface BuilderTile {
  /** Unique per question (the same letter can appear twice). */
  id: string;
  letterId: string;
  /** Base character, always drawn isolated. */
  char: string;
}

export interface WordBuilderQuestion extends QuestionBase {
  word: WordEntry;
  /** Letter ids in the required order. */
  target: string[];
  tiles: BuilderTile[];
}

const randomInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

const decoyLetters = (targetLetters: Letter[], count: number): Letter[] => {
  const used = new Set(targetLetters.map((l) => l.id));
  // Look-alike decoys: family members and listed look-alikes of the word's letters.
  const confusable = new Set(targetLetters.flatMap((l) => getConfusableLetters(l).map((c) => c.id)));
  const pool = getCoreLetters().filter((l) => !used.has(l.id));
  const similar = pool.filter((l) => confusable.has(l.id));
  return [
    ...sample(similar, count),
    ...sample(
      pool.filter((l) => !confusable.has(l.id)),
      count,
    ),
  ].slice(0, count);
};

const shuffleAwayFromOrder = (tiles: BuilderTile[], target: string[]): BuilderTile[] => {
  let out = shuffle(tiles);
  for (let i = 0; i < ActivityConfig.shuffleAttempts && out.every((tile, idx) => tile.letterId === target[idx]); i++) {
    out = shuffle(tiles);
  }
  return out;
};

export const generateWordBuilder = (
  wordIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): WordBuilderQuestion[] => {
  const level = resolveDifficulty(difficulty);
  const candidates = getWords(wordIds)
    .map((word) => ({ word, units: analyzeLetters(word.ar).filter((u) => u.letter) }))
    .filter(
      ({ units }) =>
        units.length >= ActivityConfig.minBuilderLetters && units.length <= ActivityConfig.maxBuilderLetters,
    );

  return pickSequence(
    candidates,
    rounds,
    (c) => c.word.id,
    (c) => itemKey(ItemKind.Word, c.word.id),
  ).map(({ word, units }, i) => {
    const target = units.map((u) => u.letter!.id);
    const own: BuilderTile[] = units.map((u, idx) => ({ id: `t${idx}`, letterId: u.letter!.id, char: u.base }));
    const extras = isHard(level)
      ? decoyLetters(
          units.map((u) => u.letter!),
          randomInt(ActivityConfig.hardMinExtraTiles, ActivityConfig.hardMaxExtraTiles),
        ).map((l, idx) => ({ id: `d${idx}`, letterId: l.id, char: l.char }))
      : [];
    return {
      id: `${i}-${word.id}`,
      itemKey: itemKey(ItemKind.Word, word.id),
      word,
      target,
      tiles: shuffleAwayFromOrder([...own, ...extras], target),
    };
  });
};
