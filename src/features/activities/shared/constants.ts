import { Difficulty } from "@/types/content";

/** Tunables shared by the activity generators and components (no magic numbers elsewhere). */
export const ActivityConfig = {
  easyChoices: 3,
  normalChoices: 4,
  hardChoices: 6,
  /** An item is not repeated within this many of the previous picks (when the pool allows). */
  interleaveWindow: 2,
  /** Weight multiplier for an item related (e.g. confusable) to the one just asked: similar items sit side by side. */
  interleaveRelatedBoost: 1.8,
  /** An item may appear at most this many times in one session. */
  maxRepeatsPerItem: 3,
  /** Extra decoy tiles in the word builder on hard difficulty. */
  hardMinExtraTiles: 1,
  hardMaxExtraTiles: 2,
  minBuilderLetters: 2,
  maxBuilderLetters: 9,
  shuffleAttempts: 8,
  /** Probability that a phrase with a reply asks "which is the correct reply?". */
  replyModeChance: 0.4,
  /** Numbers within this distance count as "similar" decoys. */
  numberNeighbourSpan: 3,
  /** Prefix of the mastery variant used by trace rounds (keeps them apart from form mastery). */
  traceVariantPrefix: "trace-",
  /** Digits shown as percent. */
  percentBase: 100,
} as const;

export const CHOICES_BY_DIFFICULTY: Record<Difficulty, number> = {
  [Difficulty.Easy]: ActivityConfig.easyChoices,
  [Difficulty.Normal]: ActivityConfig.normalChoices,
  [Difficulty.Hard]: ActivityConfig.hardChoices,
};

/** Unicode shadda (used to illustrate the assimilated sun letter). */
export const SHADDA = "ّ";
/** The definite article written without vowels. */
export const DEFINITE_ARTICLE = "ال";
/** Index of the letter that follows the article in `analyzeLetters(word)`. */
export const LETTER_AFTER_ARTICLE_INDEX = 2;
