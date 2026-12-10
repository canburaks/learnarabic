import type { Diacritic, Difficulty, Letter } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getCoreLetters, getLetter } from "@/lib/content/letters";
import { getAllDiacritics, getDiacritics } from "@/lib/content/glossary";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, pickOne, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { choiceCountFor, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { QuestionBase } from "@/features/activities/types";

export const DiacriticDirection = {
  /** Syllable shown → pick its sound. */
  SoundFromSyllable: "sound-from-syllable",
  /** Sound shown → pick the syllable. */
  SyllableFromSound: "syllable-from-sound",
} as const;
export type DiacriticDirection = (typeof DiacriticDirection)[keyof typeof DiacriticDirection];

/** Letters mixed in as decoys when the lesson only uses a handful. */
const EXTRA_DECOY_LETTERS = 6;

export interface Syllable {
  /** `<letterId>:<diacriticId>` */
  id: string;
  letter: Letter;
  diacritic: Diacritic;
  /** Arabic syllable, e.g. بَ */
  text: string;
  /** Latin sound, e.g. "ba" */
  sound: string;
}

export interface DiacriticMatchQuestion extends QuestionBase {
  direction: DiacriticDirection;
  target: Syllable;
  choices: Syllable[];
}

export const toSyllable = (letter: Letter, diacritic: Diacritic): Syllable => ({
  id: `${letter.id}:${diacritic.id}`,
  letter,
  diacritic,
  text: letter.char + diacritic.mark,
  sound: letter.translit + diacritic.sound,
});

const uniqueLetters = (letters: Letter[]) => [...new Map(letters.map((l) => [l.id, l])).values()];
const syllables = (letters: Letter[], diacritics: Diacritic[]) => letters.flatMap((l) => diacritics.map((d) => toSyllable(l, d)));

/**
 * Decoys come only from what the lesson teaches (its letters × its marks), so a beginner
 * never meets an untaught mark such as tanwin. The pool widens — extra letters first,
 * then every mark — only when it cannot fill the choices.
 */
const buildDecoyPool = (letters: Letter[], diacritics: Diacritic[], wanted: number): Syllable[] => {
  const taught = syllables(letters, diacritics);
  if (taught.length >= wanted) return taught;
  const widerLetters = uniqueLetters([...letters, ...shuffle(getCoreLetters()).slice(0, EXTRA_DECOY_LETTERS)]);
  const wider = syllables(widerLetters, diacritics);
  return wider.length >= wanted ? wider : syllables(widerLetters, getAllDiacritics());
};

export const generateDiacriticMatch = (
  diacriticIds: string[],
  letterIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty?: Difficulty,
): DiacriticMatchQuestion[] => {
  const diacritics = getDiacritics(diacriticIds);
  // Content may still be empty while it is being written: no diacritics → empty state.
  if (diacritics.length === 0) return [];
  const chosen = letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  const letters = chosen.length > 0 ? chosen : shuffle(getCoreLetters()).slice(0, EXTRA_DECOY_LETTERS);
  if (letters.length === 0) return [];

  const level = resolveDifficulty(difficulty);
  const targets = letters.flatMap((l) => diacritics.map((d) => toSyllable(l, d)));
  const wanted = choiceCountFor(level);
  const pool = buildDecoyPool(letters, diacritics, wanted);

  return pickSequence(
    targets,
    rounds,
    (s) => s.id,
    (s) => itemKey(ItemKind.Diacritic, s.diacritic.id, s.letter.id),
  ).map((target, i) => {
    const direction = pickOne(Object.values(DiacriticDirection));
    const display = (s: Syllable) => (direction === DiacriticDirection.SoundFromSyllable ? s.sound : s.text);
    const isSimilar = (a: Syllable, b: Syllable) => a.letter.id === b.letter.id || a.diacritic.id === b.diacritic.id;
    const seen = new Set([display(target)]);
    const decoys: Syllable[] = [];
    for (const candidate of pickDistractors(target, pool, pool.length, isSimilar, (a, b) => a.id === b.id)) {
      if (decoys.length >= wanted - 1) break;
      if (seen.has(display(candidate))) continue; // answers must be distinguishable
      seen.add(display(candidate));
      decoys.push(candidate);
    }
    return {
      id: `${i}-${target.id}`,
      itemKey: itemKey(ItemKind.Diacritic, target.diacritic.id, target.letter.id),
      direction,
      target,
      choices: shuffle([target, ...decoys]),
    };
  });
};
