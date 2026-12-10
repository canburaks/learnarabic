import type { Letter, LetterPosition } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAvailablePositions, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { pickSequence } from "@/features/activities/generators/sequence";
import type { QuestionBase } from "@/features/activities/types";

export interface WriteRecallQuestion extends QuestionBase {
  letter: Letter;
  position: LetterPosition;
}

interface Target {
  letter: Letter;
  position: LetterPosition;
}

/** Letter × form pairs to draw from memory (every available form unless `positions` narrows it). */
export const generateWriteRecall = (
  letterIds: string[],
  positions?: LetterPosition[],
  rounds: number = LearningConfig.defaultRounds,
): WriteRecallQuestion[] => {
  const targets: Target[] = letterIds
    .map(getLetter)
    .filter((l): l is Letter => Boolean(l))
    .flatMap((letter) =>
      getAvailablePositions(letter)
        .filter((p) => !positions?.length || positions.includes(p))
        .map((position) => ({ letter, position })),
    );
  return pickSequence(
    targets,
    rounds,
    (t) => `${t.letter.id}:${t.position}`,
    (t) => itemKey(ItemKind.Letter, t.letter.id, t.position),
  ).map((t, i) => ({
    id: `${i}-${t.letter.id}-${t.position}`,
    itemKey: itemKey(ItemKind.Letter, t.letter.id, t.position),
    letter: t.letter,
    position: t.position,
  }));
};
