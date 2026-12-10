import { LearningConfig } from "@/config/learning";
import { isDue, strengthOf } from "@/lib/progress/scheduler";
import { useProgressStore } from "@/stores/progress-store";

/**
 * Adaptive weighting: new, weak, often-missed and due items are picked more
 * often. Read once at generation time (not reactive).
 */
export const masteryWeight = (itemKey: string): number => {
  const record = useProgressStore.getState().mastery[itemKey];
  if (!record) return 2; // unseen → fairly likely
  const missRatio = record.attempts > 0 ? 1 - record.correct / record.attempts : 0;
  const dueBoost = isDue(record) ? 1 : 0;
  return 0.5 + (1 - strengthOf(record)) + missRatio * LearningConfig.weakItemWeight + dueBoost;
};
