import type { Letter, LetterPosition } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAvailablePositions, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { masteryWeight } from "@/features/activities/generators/adaptive";
import { weightedPick } from "@/features/activities/generators/random";
import type { QuestionBase } from "@/features/activities/types";

export interface FormIdentifyQuestion extends QuestionBase {
  letter: Letter;
  position: LetterPosition;
  choices: LetterPosition[];
}

export const generateFormIdentify = (
  letterIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): FormIdentifyQuestion[] => {
  const letters = letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  const pairs = letters.flatMap((letter) => getAvailablePositions(letter).map((position) => ({ letter, position })));
  if (pairs.length === 0) return [];
  const questions: FormIdentifyQuestion[] = [];
  let previous: string | undefined;
  let previousLetterId: string | undefined;
  for (let i = 0; i < rounds; i++) {
    // Adaptive: weak letter/position pairs come up more; avoid immediate repeats.
    // Interleave letters: prefer a different letter than the last question (then a different pair).
    const otherLetters = pairs.filter((p) => p.letter.id !== previousLetterId);
    const otherPairs = pairs.filter((p) => `${p.letter.id}:${p.position}` !== previous);
    const candidates = otherLetters.length ? otherLetters : otherPairs;
    const { letter, position } = weightedPick(candidates.length ? candidates : pairs, (p) =>
      masteryWeight(itemKey(ItemKind.Letter, p.letter.id, p.position)),
    );
    previous = `${letter.id}:${position}`;
    previousLetterId = letter.id;
    questions.push({
      id: `${i}-${letter.id}-${position}`,
      itemKey: itemKey(ItemKind.Letter, letter.id, position),
      letter,
      position,
      choices: getAvailablePositions(letter),
    });
  }
  return questions;
};
