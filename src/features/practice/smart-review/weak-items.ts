import { type ItemKind, ItemKind as Kind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import type { MasteryRecord } from "@/stores/progress-store";
import { isDue, isLearned, strengthOf } from "@/lib/progress/scheduler";
import { getLetter } from "@/lib/content/letters";
import { getDiacritic, getNumber, getPhrase } from "@/lib/content/glossary";
import { getWord } from "@/lib/content/words";
import { getMinimalPair, isFalseFriendFor, isLoanFor } from "@/lib/content/bridges";
import { PracticeConfig } from "@/features/practice/constants";
import type { Locale } from "@/config/i18n";

export interface WeakItem {
  kind: ItemKind;
  id: string;
  /** Narrowing variant of the mastery key (letter position, diacritic's letter …). */
  variant?: string;
  /** Higher = weaker. */
  weakness: number;
}

/** Does this item exist for the learner's audience? (Loans / false friends are per locale.) */
const existsFor = (locale: Locale): Record<ItemKind, (id: string) => boolean> => ({
  [Kind.Letter]: (id) => Boolean(getLetter(id)),
  [Kind.Word]: (id) => Boolean(getWord(id)),
  [Kind.Phrase]: (id) => Boolean(getPhrase(id)),
  [Kind.Number]: (id) => Boolean(getNumber(id)),
  [Kind.Diacritic]: (id) => Boolean(getDiacritic(id)),
  [Kind.Contrast]: (id) => Boolean(getMinimalPair(id)),
  [Kind.Loan]: (id) => isLoanFor(id, locale),
  [Kind.FalseFriend]: (id) => isFalseFriendFor(id, locale),
});

const KINDS = new Set<string>(Object.values(Kind));
const isKind = (value: string): value is ItemKind => KINDS.has(value);

const weaknessOf = (r: MasteryRecord): number => {
  const missRatio = r.attempts > 0 ? 1 - r.correct / r.attempts : 0;
  return 1 - strengthOf(r) + missRatio * LearningConfig.weakItemWeight + (isDue(r) ? 1 : 0);
};

/** The learner's weakest items from the mastery store, strongest need first, per kind capped. */
export const collectWeakItems = (mastery: Record<string, MasteryRecord>, locale: Locale): WeakItem[] => {
  const exists = existsFor(locale);
  const byItem = new Map<string, WeakItem>();
  for (const [key, record] of Object.entries(mastery)) {
    const [kind, id, variant] = key.split(":");
    if (!isKind(kind) || !id || !exists[kind](id)) continue;
    if (record.attempts === 0 || (isLearned(record) && !isDue(record))) continue;
    const identity = `${kind}:${id}`;
    const weakness = weaknessOf(record);
    const known = byItem.get(identity);
    if (!known || weakness > known.weakness) byItem.set(identity, { kind, id, variant, weakness });
  }
  const sorted = [...byItem.values()].sort((a, b) => b.weakness - a.weakness);
  const taken = new Map<ItemKind, number>();
  return sorted.filter((item) => {
    const count = taken.get(item.kind) ?? 0;
    taken.set(item.kind, count + 1);
    return count < PracticeConfig.smartReviewItemsPerKind;
  });
};
