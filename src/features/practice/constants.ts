import { ActivityType, Difficulty } from "@/types/content";

/** Tunables of the practice hub (no magic numbers in components). */
export const PracticeConfig = {
  roundOptions: [5, 8, 12, 20] as const,
  defaultRounds: 8,
  /** Weakest items taken per content kind for the smart review. */
  smartReviewItemsPerKind: 10,
  /** Questions per activity inside a smart review. */
  smartReviewRounds: 6,
  percentBase: 100,
} as const;

export const DIFFICULTY_OPTIONS = [Difficulty.Easy, Difficulty.Normal, Difficulty.Hard] as const;

/** Mastery/results key of an activity run from the hub. */
export const practiceActivityKey = (type: ActivityType): string => `practice/${type}`;
export const SMART_REVIEW_KEY = "practice/smart-review";

export const ALL_ACTIVITY_TYPES: readonly ActivityType[] = Object.values(ActivityType);
export const isActivityType = (value: string): value is ActivityType =>
  (ALL_ACTIVITY_TYPES as readonly string[]).includes(value);
