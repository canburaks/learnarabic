import { type ActivitySpec, ActivityType, Difficulty, ItemKind, WordTag } from "@/types/content";
import { getAvailablePositions, getCoreLetters, getLetter } from "@/lib/content/letters";
import { getAllWords } from "@/lib/content/words";
import { UNVOWELED_VARIANT } from "@/features/activities/sign-read/generate";
import { PracticeConfig } from "@/features/practice/constants";
import type { WeakItem } from "@/features/practice/smart-review/weak-items";

const MIN_SIGN_WORDS = 4;

const idsOf = (items: WeakItem[], kind: ItemKind) => items.filter((i) => i.kind === kind).map((i) => i.id);

/** Turns weak items into a short sequence of activities that drill exactly those items. */
export const buildSmartReviewSteps = (weak: WeakItem[]): ActivitySpec[] => {
  const rounds = PracticeConfig.smartReviewRounds;
  const steps: ActivitySpec[] = [];

  const letterIds = idsOf(weak, ItemKind.Letter);
  if (letterIds.length > 0) {
    // Normal difficulty makes the decoys look-alike letters of the same skeleton family.
    steps.push({
      activity: ActivityType.LetterRecognize,
      params: { letterIds, rounds, difficulty: Difficulty.Normal },
    });
    const hasForms = letterIds.some((id) => {
      const letter = getLetter(id);
      return letter && getAvailablePositions(letter).length > 1;
    });
    if (hasForms) steps.push({ activity: ActivityType.FormIdentify, params: { letterIds, rounds } });
  }

  const words = weak.filter((i) => i.kind === ItemKind.Word);
  const signIds = words.filter((i) => i.variant === UNVOWELED_VARIANT).map((i) => i.id);
  if (signIds.length > 0) {
    // Sign reading needs decoy meanings: top up with other sign words.
    const spare = getAllWords()
      .filter((w) => w.tags.includes(WordTag.Sign) && !signIds.includes(w.id))
      .map((w) => w.id);
    const wordIds =
      signIds.length >= MIN_SIGN_WORDS ? signIds : [...signIds, ...spare.slice(0, MIN_SIGN_WORDS - signIds.length)];
    steps.push({ activity: ActivityType.SignRead, params: { wordIds, rounds } });
  }
  const wordIds = words.filter((i) => i.variant !== UNVOWELED_VARIANT).map((i) => i.id);
  if (wordIds.length > 0) {
    steps.push({ activity: ActivityType.WordBuilder, params: { wordIds, rounds } });
    steps.push({ activity: ActivityType.PositionPredict, params: { wordIds, rounds } });
  }

  const phraseIds = idsOf(weak, ItemKind.Phrase);
  if (phraseIds.length > 0) steps.push({ activity: ActivityType.PhraseMatch, params: { phraseIds, rounds } });

  const numberIds = idsOf(weak, ItemKind.Number);
  if (numberIds.length > 0) steps.push({ activity: ActivityType.NumberMatch, params: { numberIds, rounds } });

  const diacriticItems = weak.filter((i) => i.kind === ItemKind.Diacritic);
  if (diacriticItems.length > 0) {
    const letters = diacriticItems.flatMap((i) => (i.variant && getLetter(i.variant) ? [i.variant] : []));
    steps.push({
      activity: ActivityType.DiacriticMatch,
      params: {
        diacriticIds: diacriticItems.map((i) => i.id),
        letterIds: letters.length > 0 ? letters : getCoreLetters().map((l) => l.id),
        rounds,
      },
    });
  }

  const pairIds = idsOf(weak, ItemKind.Contrast);
  if (pairIds.length > 0) steps.push({ activity: ActivityType.MinimalPair, params: { pairIds, rounds } });

  const loanIds = idsOf(weak, ItemKind.Loan);
  if (loanIds.length > 0) steps.push({ activity: ActivityType.ReverseLoan, params: { loanIds, rounds } });

  const friendIds = idsOf(weak, ItemKind.FalseFriend);
  if (friendIds.length > 0) steps.push({ activity: ActivityType.FalseFriend, params: { friendIds, rounds } });
  return steps;
};
