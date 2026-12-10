import type { Letter, LetterPosition } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAvailablePositions, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { ActivityConfig } from "@/features/activities/shared/constants";
import type { QuestionBase } from "@/features/activities/types";

export interface TraceQuestion extends QuestionBase {
  letter: Letter;
  position: LetterPosition;
}

/** One round per requested form (default: every form the letter has). */
export const generateTrace = (letterId: string, positions?: LetterPosition[], rounds?: number): TraceQuestion[] => {
  const letter = getLetter(letterId);
  if (!letter) return [];
  const available = getAvailablePositions(letter);
  const wanted = positions?.length ? available.filter((p) => positions.includes(p)) : available;
  return wanted.slice(0, rounds ?? LearningConfig.defaultRounds).map((position) => ({
    id: `${letter.id}-${position}`,
    itemKey: itemKey(ItemKind.Letter, letter.id, `${ActivityConfig.traceVariantPrefix}${position}`),
    letter,
    position,
  }));
};
