import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { LearningConfig } from "@/config/learning";
import { StorageKey } from "@/stores/storage-keys";

export interface MasteryRecord {
  /** Leitner box 0..maxMasteryBox */
  box: number;
  correct: number;
  attempts: number;
  lastSeenAt: number;
}

export interface ActivityRecord {
  runs: number;
  bestAccuracy: number;
  lastAccuracy: number;
  lastRunAt: number;
}

export interface LessonRecord {
  completedAt: number;
  bestAccuracy: number;
}

export interface ActivityResult {
  correct: number;
  total: number;
}

interface ProgressState {
  mastery: Record<string, MasteryRecord>;
  activities: Record<string, ActivityRecord>;
  lessons: Record<string, LessonRecord>;
  /** ISO day strings (yyyy-mm-dd) on which the learner studied. */
  studyDays: string[];
}

interface ProgressActions {
  recordAnswer: (itemKey: string, isCorrect: boolean) => void;
  recordActivity: (activityKey: string, result: ActivityResult) => void;
  completeLesson: (lessonKey: string, accuracy: number) => void;
  resetProgress: () => void;
}

const today = () => new Date().toISOString().slice(0, 10);
const withStudyDay = (days: string[]) => (days.includes(today()) ? days : [...days, today()]);
export const accuracyOf = ({ correct, total }: ActivityResult) => (total > 0 ? correct / total : 0);

const INITIAL: ProgressState = { mastery: {}, activities: {}, lessons: {}, studyDays: [] };

export const useProgressStore = create<ProgressState & ProgressActions>()(
  persist(
    (set) => ({
      ...INITIAL,
      recordAnswer: (itemKey, isCorrect) =>
        set((s) => {
          const prev = s.mastery[itemKey] ?? { box: 0, correct: 0, attempts: 0, lastSeenAt: 0 };
          const box = isCorrect
            ? Math.min(prev.box + 1, LearningConfig.maxMasteryBox)
            : Math.max(prev.box - 2, 0);
          return {
            mastery: {
              ...s.mastery,
              [itemKey]: {
                box,
                correct: prev.correct + (isCorrect ? 1 : 0),
                attempts: prev.attempts + 1,
                lastSeenAt: Date.now(),
              },
            },
            studyDays: withStudyDay(s.studyDays),
          };
        }),
      recordActivity: (activityKey, result) =>
        set((s) => {
          const accuracy = accuracyOf(result);
          const prev = s.activities[activityKey];
          return {
            activities: {
              ...s.activities,
              [activityKey]: {
                runs: (prev?.runs ?? 0) + 1,
                bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, accuracy),
                lastAccuracy: accuracy,
                lastRunAt: Date.now(),
              },
            },
            studyDays: withStudyDay(s.studyDays),
          };
        }),
      completeLesson: (lessonKey, accuracy) =>
        set((s) => ({
          lessons: {
            ...s.lessons,
            [lessonKey]: {
              completedAt: s.lessons[lessonKey]?.completedAt ?? Date.now(),
              bestAccuracy: Math.max(s.lessons[lessonKey]?.bestAccuracy ?? 0, accuracy),
            },
          },
          studyDays: withStudyDay(s.studyDays),
        })),
      resetProgress: () => set(INITIAL),
    }),
    {
      name: StorageKey.Progress,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

/* ── Selectors ── */
export const selectMasteryBox = (key: string) => (s: ProgressState) => s.mastery[key]?.box ?? 0;
export const selectIsLessonDone = (key: string) => (s: ProgressState) => Boolean(s.lessons[key]);
