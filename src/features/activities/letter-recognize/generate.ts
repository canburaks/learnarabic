import type { Difficulty, Letter, LetterPosition } from "@/types/content";
import { ItemKind, LetterPosition as Pos } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAvailablePositions, getCoreLetters, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, pickOne, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { choiceCountFor, isEasy, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { QuestionBase } from "@/features/activities/types";

export interface LetterRecognizeQuestion extends QuestionBase {
  letter: Letter;
  /** Form shown to the learner. */
  position: LetterPosition;
  /** Letter ids (correct one included), shuffled. */
  choiceIds: string[];
}

const sameLetter = (a: Letter, b: Letter) => a.id === b.id;
const sameFamily = (a: Letter, b: Letter) => a.family === b.family;
const noneSimilar = () => false;

export const generateLetterRecognize = (
  letterIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): LetterRecognizeQuestion[] => {
  const letters = letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  if (letters.length === 0) return [];
  const level = resolveDifficulty(difficulty);
  const pool = [...new Map([...letters, ...getCoreLetters()].map((l) => [l.id, l])).values()];
  // Normal / hard: look-alike letters (same skeleton family) are the decoys that teach.
  const isSimilar = isEasy(level) ? noneSimilar : sameFamily;
  const wanted = Math.min(choiceCountFor(level), pool.length);

  return pickSequence(
    letters,
    rounds,
    (l) => l.id,
    (l) => itemKey(ItemKind.Letter, l.id),
  ).map((letter, i) => {
    const position = isEasy(level) ? Pos.Isolated : pickOne(getAvailablePositions(letter));
    const decoys = pickDistractors(letter, pool, wanted - 1, isSimilar, sameLetter);
    return {
      id: `${i}-${letter.id}`,
      itemKey: itemKey(ItemKind.Letter, letter.id),
      letter,
      position,
      choiceIds: shuffle([letter, ...decoys]).map((l) => l.id),
    };
  });
};
