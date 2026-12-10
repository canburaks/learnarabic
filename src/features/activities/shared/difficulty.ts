import { type Difficulty, Difficulty as D } from "@/types/content";
import { useSettingsStore } from "@/stores/settings-store";
import { CHOICES_BY_DIFFICULTY } from "@/features/activities/shared/constants";

/** Activity param wins; otherwise the learner's global difficulty setting. */
export const resolveDifficulty = (difficulty?: Difficulty): Difficulty =>
  difficulty ?? useSettingsStore.getState().difficulty;

export const choiceCountFor = (difficulty: Difficulty): number => CHOICES_BY_DIFFICULTY[difficulty];

export const isHard = (difficulty: Difficulty): boolean => difficulty === D.Hard;
export const isEasy = (difficulty: Difficulty): boolean => difficulty === D.Easy;

/** Grid columns for N answer tiles. */
export const columnsFor = (count: number): 2 | 3 | 4 => (count <= 2 ? 2 : count === 4 ? 4 : 3);
