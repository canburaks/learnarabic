import { type ActivitySpec, ActivityType, ItemKind } from "@/types/content";
import { getAvailablePositions, getCoreLetters, getLetter } from "@/lib/content/letters";
import { PracticeConfig } from "@/features/practice/constants";
import type { WeakItem } from "@/features/practice/smart-review/weak-items";

const idsOf = (items: WeakItem[], kind: ItemKind) => items.filter((i) => i.kind === kind).map((i) => i.id);

/** Turns weak items into a short sequence of activities that drill exactly those items. */
export const buildSmartReviewSteps = (weak: WeakItem[]): ActivitySpec[] => {
  const rounds = PracticeConfig.smartReviewRounds;
  const steps: ActivitySpec[] = [];

  const letterIds = idsOf(weak, ItemKind.Letter);
  if (letterIds.length > 0) {
    steps.push({ activity: ActivityType.LetterRecognize, params: { letterIds, rounds } });
    const hasForms = letterIds.some((id) => {
      const letter = getLetter(id);
      return letter && getAvailablePositions(letter).length > 1;
    });
    if (hasForms) steps.push({ activity: ActivityType.FormIdentify, params: { letterIds, rounds } });
  }

  const wordIds = idsOf(weak, ItemKind.Word);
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
      params: { diacriticIds: diacriticItems.map((i) => i.id), letterIds: letters.length > 0 ? letters : getCoreLetters().map((l) => l.id), rounds },
    });
  }
  return steps;
};
