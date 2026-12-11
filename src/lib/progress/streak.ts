import { ReviewConfig } from "@/config/learning";
import { daysBetween, localDay } from "@/lib/progress/days";

/**
 * Forgiving streak (docs/LEARNING-STRATEGY.md → Motivation): consecutive study days
 * where a gap of up to `streakGraceDays` missed days does not break the streak.
 */
export interface StreakInfo {
  /** Study days in the current streak. */
  current: number;
  /** True if the learner has already studied today. */
  hasStudiedToday: boolean;
  /** Study days within the last 7 days (including today). */
  weekDays: number;
  weeklyGoal: number;
}

export const computeStreak = (studyDays: readonly string[], today: string = localDay()): StreakInfo => {
  const days = [...new Set(studyDays)].sort();
  const weekDays = days.filter((d) => {
    const diff = daysBetween(d, today);
    return diff >= 0 && diff < 7;
  }).length;
  const base = { hasStudiedToday: days.at(-1) === today, weekDays, weeklyGoal: ReviewConfig.weeklyGoalDays };
  if (days.length === 0) return { ...base, current: 0 };

  const maxGap = ReviewConfig.streakGraceDays + 1;
  // The streak is alive if the last study day is within the grace window.
  if (daysBetween(days.at(-1)!, today) > maxGap) return { ...base, current: 0 };
  let current = 1;
  for (let i = days.length - 1; i > 0; i--) {
    if (daysBetween(days[i - 1], days[i]) > maxGap) break;
    current++;
  }
  return { ...base, current };
};
