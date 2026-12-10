import { type ItemKind, ItemKind as Kind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import type { MasteryRecord } from "@/stores/progress-store";
import { getLetter } from "@/lib/content/letters";
import { getDiacritic, getNumber, getPhrase } from "@/lib/content/glossary";
import { getWord } from "@/lib/content/words";
import { PracticeConfig } from "@/features/practice/constants";

export interface WeakItem {
  kind: ItemKind;
  id: string;
  /** Narrowing variant of the mastery key (letter position, diacritic's letter …). */
  variant?: string;
  /** Higher = weaker. */
  weakness: number;
}

const EXISTS: Record<ItemKind, (id: string) => boolean> = {
  [Kind.Letter]: (id) => Boolean(getLetter(id)),
  [Kind.Word]: (id) => Boolean(getWord(id)),
  [Kind.Phrase]: (id) => Boolean(getPhrase(id)),
  [Kind.Number]: (id) => Boolean(getNumber(id)),
  [Kind.Diacritic]: (id) => Boolean(getDiacritic(id)),
};

const isKind = (value: string): value is ItemKind => value in EXISTS;

const weaknessOf = (r: MasteryRecord): number => {
  const missRatio = r.attempts > 0 ? 1 - r.correct / r.attempts : 0;
  return LearningConfig.maxMasteryBox - r.box + missRatio * LearningConfig.weakItemWeight;
};

/** The learner's weakest items from the mastery store, strongest need first, per kind capped. */
export const collectWeakItems = (mastery: Record<string, MasteryRecord>): WeakItem[] => {
  const byItem = new Map<string, WeakItem>();
  for (const [key, record] of Object.entries(mastery)) {
    const [kind, id, variant] = key.split(":");
    if (!isKind(kind) || !id || !EXISTS[kind](id)) continue;
    if (record.attempts === 0 || record.box >= LearningConfig.masteredBox) continue;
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
