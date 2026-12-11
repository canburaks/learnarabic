import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { StorageKey } from "@/stores/storage-keys";
import { localDay } from "@/lib/progress/days";
import {
  applyAnswer,
  type LegacyMasteryRecord,
  type MasteryRecord,
  migrateLegacyRecord,
} from "@/lib/progress/scheduler";

export type { MasteryRecord } from "@/lib/progress/scheduler";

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
  /** Spaced-review record per item key (see lib/progress/item-keys, lib/progress/scheduler). */
  mastery: Record<string, MasteryRecord>;
  activities: Record<string, ActivityRecord>;
  lessons: Record<string, LessonRecord>;
  /** Local days (yyyy-mm-dd) on which the learner studied. */
  studyDays: string[];
}

interface ProgressActions {
  /** Records one answer and reschedules the item (signature unchanged since v1). */
  recordAnswer: (itemKey: string, isCorrect: boolean) => void;
  recordActivity: (activityKey: string, result: ActivityResult) => void;
  completeLesson: (lessonKey: string, accuracy: number) => void;
  resetProgress: () => void;
}

const withStudyDay = (days: string[]) => {
  const today = localDay();
  return days.includes(today) ? days : [...days, today];
};
export const accuracyOf = ({ correct, total }: ActivityResult) => (total > 0 ? correct / total : 0);

const INITIAL: ProgressState = { mastery: {}, activities: {}, lessons: {}, studyDays: [] };

/** v1 stored Leitner boxes; v2 stores spaced-review records; v3 renamed lessons (see RENAMED_LESSONS). */
const STORE_VERSION = 3;

/** Lesson ids renamed after release: old id → new id (lesson and activity keys contain the id). */
const RENAMED_LESSONS: Record<string, string> = { "abu-dhabi-signs": "street-signs" };

const renameKeys = <T>(record: Record<string, T>): Record<string, T> =>
  Object.fromEntries(
    Object.entries(record).map(([key, value]) => [
      Object.entries(RENAMED_LESSONS).reduce((k, [from, to]) => k.replace(from, to), key),
      value,
    ]),
  );

const migrate = (persisted: unknown, version: number): ProgressState => {
  const state = { ...INITIAL, ...(persisted as Partial<ProgressState>) };
  if (version < 2) {
    const now = Date.now();
    const legacy = (state.mastery ?? {}) as unknown as Record<string, LegacyMasteryRecord>;
    state.mastery = Object.fromEntries(
      Object.entries(legacy).map(([key, record], i) => [key, migrateLegacyRecord(record, i, now)]),
    );
  }
  if (version < 3) {
    state.lessons = renameKeys(state.lessons ?? {});
    state.activities = renameKeys(state.activities ?? {});
  }
  return state;
};

export const useProgressStore = create<ProgressState & ProgressActions>()(
  persist(
    (set) => ({
      ...INITIAL,
      recordAnswer: (itemKey, isCorrect) =>
        set((s) => ({
          mastery: { ...s.mastery, [itemKey]: applyAnswer(s.mastery[itemKey], isCorrect) },
          studyDays: withStudyDay(s.studyDays),
        })),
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
      version: STORE_VERSION,
      migrate,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

/* ── Selectors ── */
export const selectIsLessonDone = (key: string) => (s: ProgressState) => Boolean(s.lessons[key]);
