import type { MinimalPair } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getMinimalPairs } from "@/lib/content/bridges";
import { itemKey } from "@/lib/progress/item-keys";
import { pickOne } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import type { QuestionBase } from "@/features/activities/types";

/** Which side of the pair is the target: A = first string of the row, B = second. */
export const PairSide = { A: "a", B: "b" } as const;
export type PairSide = (typeof PairSide)[keyof typeof PairSide];

export interface MinimalPairQuestion extends QuestionBase {
  pair: MinimalPair;
  /** The row's two strings, [A, B]. */
  row: [string, string];
  target: PairSide;
}

export const sideText = (q: Pick<MinimalPairQuestion, "row">, side: PairSide): string =>
  q.row[side === PairSide.A ? 0 : 1];

export const generateMinimalPair = (
  pairIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): MinimalPairQuestion[] => {
  const pairs = getMinimalPairs(pairIds).filter((p) => p.rows.length > 0);
  return pickSequence(
    pairs,
    rounds,
    (p) => p.id,
    (p) => itemKey(ItemKind.Contrast, p.id),
  ).map((pair, i) => ({
    id: `${i}-${pair.id}`,
    itemKey: itemKey(ItemKind.Contrast, pair.id),
    pair,
    row: pickOne(pair.rows),
    target: pickOne([PairSide.A, PairSide.B]),
  }));
};
