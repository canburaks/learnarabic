import { ReviewConfig } from "@/config/learning";
import { addLocalDays, localDay } from "@/lib/progress/days";

/**
 * Spaced-review scheduler (LEARNING-STRATEGY.md → P1). Pure functions; the
 * progress store calls `applyAnswer` for every activity answer.
 */

/** One answer: [timestamp, 1 = correct | 0 = wrong]. */
export type ReviewEvent = [number, 0 | 1];

export interface MasteryRecord {
  /** Spacing step, index into ReviewConfig.intervalsDays (0 = new). */
  step: number;
  correct: number;
  attempts: number;
  firstSeenAt: number;
  lastSeenAt: number;
  /** When the item should be reviewed next. */
  dueAt: number;
  /** Distinct local days (yyyy-mm-dd) with at least one correct answer, newest last. */
  correctDays: string[];
  /** Times the item dropped back after having reached step ≥ learnedMinStep. */
  lapses: number;
  /** Recent answers, newest last (kept for a future FSRS migration). */
  history: ReviewEvent[];
}

export const ItemStage = {
  New: "new",
  Learning: "learning",
  Learned: "learned",
} as const;
export type ItemStage = (typeof ItemStage)[keyof typeof ItemStage];

const MAX_STEP = ReviewConfig.intervalsDays.length - 1;
const MINUTE = 60_000;

const keepLast = <T>(items: T[], limit: number) => (items.length > limit ? items.slice(-limit) : items);

/** Applies one answer to a record (undefined = first encounter). */
export const applyAnswer = (prev: MasteryRecord | undefined, isCorrect: boolean, now: number = Date.now()): MasteryRecord => {
  const today = localDay(now);
  const base: MasteryRecord = prev ?? {
    step: 0,
    correct: 0,
    attempts: 0,
    firstSeenAt: now,
    lastSeenAt: now,
    dueAt: now,
    correctDays: [],
    lapses: 0,
    history: [],
  };
  const history = keepLast<ReviewEvent>([...base.history, [now, isCorrect ? 1 : 0]], ReviewConfig.historyLimit);
  const common = { attempts: base.attempts + 1, lastSeenAt: now, history };

  if (!isCorrect) {
    const isLapse = base.step >= ReviewConfig.learnedMinStep;
    return {
      ...base,
      ...common,
      step: Math.max(base.step - 1, 0),
      lapses: base.lapses + (isLapse ? 1 : 0),
      dueAt: now + ReviewConfig.relearnMinutes * MINUTE,
    };
  }

  // Credit spacing at most once per local day: same-day repeats cannot fake retention.
  const isFirstCorrectToday = base.correctDays.at(-1) !== today;
  const step = isFirstCorrectToday ? Math.min(base.step + 1, MAX_STEP) : base.step;
  const correctDays = isFirstCorrectToday
    ? keepLast([...base.correctDays, today], ReviewConfig.correctDaysLimit)
    : base.correctDays;
  return {
    ...base,
    ...common,
    correct: base.correct + 1,
    step,
    correctDays,
    dueAt: addLocalDays(now, ReviewConfig.intervalsDays[step]),
  };
};

export const isLearned = (r: MasteryRecord | undefined): boolean =>
  Boolean(
    r &&
      r.correct >= ReviewConfig.learnedMinCorrect &&
      r.correctDays.length >= ReviewConfig.learnedMinDays &&
      r.step >= ReviewConfig.learnedMinStep,
  );

export const itemStage = (r: MasteryRecord | undefined): ItemStage => {
  if (!r || r.attempts === 0) return ItemStage.New;
  return isLearned(r) ? ItemStage.Learned : ItemStage.Learning;
};

export const isDue = (r: MasteryRecord | undefined, now: number = Date.now()): boolean =>
  Boolean(r && r.attempts > 0 && r.dueAt <= now);

/** 0..1 strength for display (spacing step relative to the learned threshold, capped). */
export const strengthOf = (r: MasteryRecord | undefined): number =>
  r ? Math.min(r.step / (ReviewConfig.learnedMinStep + 2), 1) : 0;

/** How overdue an item is, relative to its interval (higher = review sooner). */
export const overdueRatio = (r: MasteryRecord, now: number = Date.now()): number => {
  const interval = Math.max(ReviewConfig.intervalsDays[r.step] ?? 1, 1) * 86_400_000;
  return (now - r.dueAt) / interval;
};

/* ── v1 → v2 migration (Leitner box 0..5 → spacing step + due date) ── */

export interface LegacyMasteryRecord {
  box: number;
  correct: number;
  attempts: number;
  lastSeenAt: number;
}

const BOX_TO_STEP = [0, 1, 2, 3, 3, 4];

export const migrateLegacyRecord = (legacy: LegacyMasteryRecord, index: number, now: number = Date.now()): MasteryRecord => {
  const step = Math.min(BOX_TO_STEP[legacy.box] ?? 0, MAX_STEP);
  const seenAt = legacy.lastSeenAt || now;
  const naturalDue = addLocalDays(seenAt, ReviewConfig.intervalsDays[step]);
  // Spread overdue items over a few days so returning learners don't face a wall of reviews.
  const spreadDue = addLocalDays(now, index % ReviewConfig.migrationSpreadDays);
  return {
    step,
    correct: legacy.correct,
    attempts: legacy.attempts,
    firstSeenAt: seenAt,
    lastSeenAt: seenAt,
    dueAt: naturalDue < now ? spreadDue : naturalDue,
    // v1 kept no per-day history: credit at most the last seen day.
    correctDays: legacy.correct > 0 ? [localDay(seenAt)] : [],
    lapses: 0,
    history: [],
  };
};
