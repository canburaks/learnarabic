import type { Difficulty, Phrase } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getAllPhrases, getPhrase, getPhrases, getReplyId } from "@/lib/content/glossary";
import { itemKey } from "@/lib/progress/item-keys";
import { pickDistractors, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { ActivityConfig } from "@/features/activities/shared/constants";
import { choiceCountFor, resolveDifficulty } from "@/features/activities/shared/difficulty";
import type { QuestionBase } from "@/features/activities/types";
import type { Locale } from "@/config/i18n";

export const PhraseMatchMode = {
  /** Arabic phrase → pick its meaning. */
  Meaning: "meaning",
  /** Arabic phrase → pick the correct Arabic reply. */
  Reply: "reply",
} as const;
export type PhraseMatchMode = (typeof PhraseMatchMode)[keyof typeof PhraseMatchMode];

export interface PhraseMatchQuestion extends QuestionBase {
  mode: PhraseMatchMode;
  phrase: Phrase;
  /** The right answer: the phrase itself (meaning mode) or its reply (reply mode). */
  answer: Phrase;
  choices: Phrase[];
}

const sameCategory = (a: Phrase, b: Phrase) => a.category === b.category;

export const generatePhraseMatch = (
  phraseIds: string[],
  rounds: number = LearningConfig.defaultRounds,
  difficulty: Difficulty | undefined,
  locale: Locale,
): PhraseMatchQuestion[] => {
  const phrases = getPhrases(phraseIds);
  const pool = getAllPhrases(locale);
  if (phrases.length === 0 || pool.length < 2) return [];
  const wanted = Math.min(choiceCountFor(resolveDifficulty(difficulty)), pool.length);

  return pickSequence(
    phrases,
    rounds,
    (p) => p.id,
    (p) => itemKey(ItemKind.Phrase, p.id),
  ).map((phrase, i) => {
    const replyId = getReplyId(phrase, locale);
    const reply = replyId ? getPhrase(replyId) : undefined;
    const mode =
      reply && Math.random() < ActivityConfig.replyModeChance ? PhraseMatchMode.Reply : PhraseMatchMode.Meaning;
    const answer = mode === PhraseMatchMode.Reply && reply ? reply : phrase;
    // The prompt itself never appears as a reply decoy.
    const candidates = mode === PhraseMatchMode.Reply ? pool.filter((p) => p.id !== phrase.id) : pool;
    const decoys = pickDistractors(answer, candidates, wanted - 1, sameCategory, (a, b) => a.id === b.id);
    return {
      id: `${i}-${phrase.id}-${mode}`,
      itemKey: itemKey(ItemKind.Phrase, phrase.id),
      mode,
      phrase,
      answer,
      choices: shuffle([answer, ...decoys]),
    };
  });
};
