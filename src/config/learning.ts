import { BlockType } from "@/types/content";

/** Tunables for activities and adaptive review (no magic numbers in components). */
export const LearningConfig = {
  defaultRounds: 8,
  choicesPerQuestion: 4,
  /** Weight multiplier for items the learner keeps missing. */
  weakItemWeight: 3,
  /**
   * Minimum accuracy (0..1) for a lesson to count as completed. This is a
   * "move on" gate only — items become *learned* through ReviewConfig.
   */
  lessonPassAccuracy: 0.7,
  traceCoverageGoal: 0.72,
  traceSampleGrid: 48,
} as const;

/**
 * Spaced review (docs/LEARNING-STRATEGY.md → P1). Intervals are in days; step 0 = new.
 * A correct answer advances one step at most once per local day; a wrong answer
 * drops one step and makes the item due again after `relearnMinutes`.
 */
export const ReviewConfig = {
  intervalsDays: [0, 1, 3, 7, 16, 35, 75, 150],
  relearnMinutes: 10,
  /** Learned = at least this many correct answers … */
  learnedMinCorrect: 3,
  /** … on at least this many distinct local days … */
  learnedMinDays: 2,
  /** … and at least this spacing step. */
  learnedMinStep: 2,
  historyLimit: 20,
  correctDaysLimit: 8,
  /** Max distinct items in one Today review session. */
  dailyReviewCap: 20,
  /** Items per activity step in a review session. */
  reviewRoundsPerStep: 8,
  /** Migration from v1 Leitner boxes: spread due dates over this many days. */
  migrationSpreadDays: 5,
  /** Forgiving streak: a gap of up to this many missed days keeps the streak. */
  streakGraceDays: 1,
  /** Weekly goal: study days per 7-day week. */
  weeklyGoalDays: 4,
} as const;

/**
 * Rough minutes a beginner spends on each block type; lesson durations are
 * computed from these (src/lib/content/curriculum.ts → estimateLessonMinutes).
 */
export const BLOCK_MINUTES: Record<BlockType, number> = {
  [BlockType.Intro]: 1,
  [BlockType.Tip]: 0.5,
  [BlockType.LetterSpotlight]: 1.5,
  [BlockType.LetterCompare]: 1,
  [BlockType.FormsTable]: 1,
  [BlockType.WordAnatomy]: 1.5,
  [BlockType.JoiningDemo]: 0.5,
  [BlockType.GlyphTrace]: 2,
  [BlockType.DiacriticSpotlight]: 1,
  [BlockType.NumberGrid]: 1,
  [BlockType.PhraseList]: 2,
  [BlockType.WordList]: 1.5,
  [BlockType.Explainer]: 1,
  [BlockType.Activity]: 2.5,
};

/** Audio layer tunables (hooks/use-audio.ts). */
export const AudioConfig = {
  /** ± fraction applied to the speech rate when varying speakers. */
  rateJitter: 0.08,
} as const;

export const ArabicFontScale = {
  min: 0.8,
  max: 1.6,
  step: 0.1,
  default: 1,
} as const;
