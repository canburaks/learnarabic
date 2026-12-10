import { BlockType } from "@/types/content";

/** Tunables for activities and adaptive review (no magic numbers in components). */
export const LearningConfig = {
  defaultRounds: 8,
  choicesPerQuestion: 4,
  /** Leitner boxes: 0 = new … MAX_BOX = mastered. */
  maxMasteryBox: 5,
  masteredBox: 4,
  /** Weight multiplier for items the learner keeps missing. */
  weakItemWeight: 3,
  /** Minimum accuracy (0..1) for a lesson to count as completed. */
  lessonPassAccuracy: 0.7,
  traceCoverageGoal: 0.72,
  traceSampleGrid: 48,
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
  [BlockType.Activity]: 2.5,
};

export const ArabicFontScale = {
  min: 0.8,
  max: 1.6,
  step: 0.1,
  default: 1,
} as const;
