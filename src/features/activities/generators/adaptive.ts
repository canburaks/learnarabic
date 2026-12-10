import { LearningConfig } from "@/config/learning";
import { useProgressStore } from "@/stores/progress-store";

/**
 * Adaptive weighting: items in low Leitner boxes (new or often missed) are
 * picked more often. Read once at generation time (not reactive).
 */
export const masteryWeight = (itemKey: string): number => {
  const record = useProgressStore.getState().mastery[itemKey];
  if (!record) return 2; // unseen → fairly likely
  const missRatio = record.attempts > 0 ? 1 - record.correct / record.attempts : 0;
  const boxFactor = (LearningConfig.maxMasteryBox + 1 - record.box) / (LearningConfig.maxMasteryBox + 1);
  return 0.5 + boxFactor + missRatio * LearningConfig.weakItemWeight;
};
