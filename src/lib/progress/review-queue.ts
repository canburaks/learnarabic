import { ItemKind, Register, WordTag, PhraseCategory } from "@/types/content";
import { getCoreLetters, getLetter } from "@/lib/content/letters";
import {
  getAllDiacritics,
  getAllNumbers,
  getAllPhrases,
  getDiacritic,
  getNumber,
  getPhrase,
} from "@/lib/content/glossary";
import { getAllWords, getWord } from "@/lib/content/words";
import { getMinimalPair, isFalseFriendFor, isLoanFor } from "@/lib/content/bridges";
import { isDue, isLearned, type MasteryRecord, overdueRatio } from "@/lib/progress/scheduler";
import { itemKey } from "@/lib/progress/item-keys";
import type { Locale } from "@/config/i18n";

/**
 * The Today queue (docs/LEARNING-STRATEGY.md → P2). Mastery keys can carry a variant
 * ("letter:ba:initial"); a reviewable item is the identity "kind:id", except
 * unvoweled sign reading ("word:x:unvoweled"), which is a separate skill.
 */

/** Variants that count as their own reviewable skill. */
const SEPARATE_VARIANTS = new Set(["unvoweled"]);

export interface ReviewItem {
  kind: ItemKind;
  id: string;
  /** Narrowing variant of the weakest record (letter position, "unvoweled" …). */
  variant?: string;
  /** Identity: "kind:id" or "kind:id:unvoweled". */
  identity: string;
  /** The record that drives scheduling (earliest due among the identity's keys). */
  record: MasteryRecord;
  /** Every record of this identity is learned. */
  isLearned: boolean;
}

/** Does this item exist for the learner's audience? (Loans / false friends are per locale.) */
const existsFor = (locale: Locale): Record<ItemKind, (id: string) => boolean> => ({
  [ItemKind.Letter]: (id) => Boolean(getLetter(id)),
  [ItemKind.Word]: (id) => Boolean(getWord(id)),
  [ItemKind.Phrase]: (id) => Boolean(getPhrase(id)),
  [ItemKind.Number]: (id) => Boolean(getNumber(id)),
  [ItemKind.Diacritic]: (id) => Boolean(getDiacritic(id)),
  [ItemKind.Contrast]: (id) => Boolean(getMinimalPair(id)),
  [ItemKind.Loan]: (id) => isLoanFor(id, locale),
  [ItemKind.FalseFriend]: (id) => isFalseFriendFor(id, locale),
});
const KINDS = new Set<string>(Object.values(ItemKind));
const isKind = (value: string): value is ItemKind => KINDS.has(value);

/** All reviewable items the learner has met (for this locale's audience), one per identity. */
export const collectReviewItems = (mastery: Record<string, MasteryRecord>, locale: Locale): ReviewItem[] => {
  const exists = existsFor(locale);
  const byIdentity = new Map<string, ReviewItem>();
  for (const [key, record] of Object.entries(mastery)) {
    const [kind, id, variant] = key.split(":");
    if (!isKind(kind) || !id || !exists[kind](id) || record.attempts === 0) continue;
    const identity = variant && SEPARATE_VARIANTS.has(variant) ? `${kind}:${id}:${variant}` : `${kind}:${id}`;
    const known = byIdentity.get(identity);
    if (!known) {
      byIdentity.set(identity, { kind, id, variant, identity, record, isLearned: isLearned(record) });
      continue;
    }
    const isEarlier = record.dueAt < known.record.dueAt;
    byIdentity.set(identity, {
      ...known,
      ...(isEarlier ? { record, variant } : {}),
      isLearned: known.isLearned && isLearned(record),
    });
  }
  return [...byIdentity.values()];
};

/** Due items, most overdue first, capped. */
export const getDueItems = (items: ReviewItem[], now: number, cap: number): ReviewItem[] =>
  items
    .filter((item) => isDue(item.record, now))
    .sort((a, b) => overdueRatio(b.record, now) - overdueRatio(a.record, now))
    .slice(0, cap);

export interface QueueStats {
  /** Items met at least once. */
  seen: number;
  learned: number;
  learning: number;
  due: number;
  /** Earliest due time among items not yet due (undefined if none). */
  nextDueAt?: number;
}

export const queueStats = (items: ReviewItem[], now: number): QueueStats => {
  let learned = 0;
  let due = 0;
  let nextDueAt: number | undefined;
  for (const item of items) {
    if (item.isLearned) learned++;
    if (isDue(item.record, now)) due++;
    else if (nextDueAt === undefined || item.record.dueAt < nextDueAt) nextDueAt = item.record.dueAt;
  }
  return { seen: items.length, learned, learning: items.length - learned, due, nextDueAt };
};

/* ── Can-do milestones (docs/LEARNING-STRATEGY.md §3) ── */

export const MilestoneId = {
  Letters: "letters",
  Vowels: "vowels",
  Numbers: "numbers",
  Signs: "signs",
  Phrases: "phrases",
} as const;
export type MilestoneId = (typeof MilestoneId)[keyof typeof MilestoneId];

const SURVIVAL_CATEGORIES = new Set<string>([
  PhraseCategory.Greeting,
  PhraseCategory.Courtesy,
  PhraseCategory.Directions,
  PhraseCategory.Shopping,
]);

/** Identities that make up each milestone (computed from content, so new content counts automatically). */
const MILESTONE_IDENTITIES: Record<MilestoneId, () => string[]> = {
  [MilestoneId.Letters]: () => getCoreLetters().map((l) => itemKey(ItemKind.Letter, l.id)),
  [MilestoneId.Vowels]: () => getAllDiacritics().map((d) => itemKey(ItemKind.Diacritic, d.id)),
  [MilestoneId.Numbers]: () => getAllNumbers().map((n) => itemKey(ItemKind.Number, n.id)),
  [MilestoneId.Signs]: () =>
    getAllWords()
      .filter((w) => w.tags.includes(WordTag.Sign))
      .map((w) => itemKey(ItemKind.Word, w.id, "unvoweled")),
  [MilestoneId.Phrases]: () =>
    getAllPhrases()
      .filter((p) => SURVIVAL_CATEGORIES.has(p.category) && p.register !== Register.Msa)
      .map((p) => itemKey(ItemKind.Phrase, p.id)),
};

const MILESTONE_ORDER: readonly MilestoneId[] = Object.values(MilestoneId);

export interface MilestoneProgress {
  id: MilestoneId;
  learned: number;
  total: number;
}

export const milestoneProgress = (items: ReviewItem[]): MilestoneProgress[] => {
  const learned = new Set(items.filter((i) => i.isLearned).map((i) => i.identity));
  return MILESTONE_ORDER.map((id) => {
    const identities = MILESTONE_IDENTITIES[id]();
    return { id, total: identities.length, learned: identities.filter((k) => learned.has(k)).length };
  });
};
