import type { Section } from "@/types/content";
import { type LessonRef, lessonKey } from "@/lib/content/curriculum";
import { useProgressStore } from "@/stores/progress-store";
import { useHydrated } from "@/hooks/use-hydrated";

export interface NextLesson extends LessonRef {
  /** 1-based position inside its section. */
  number: number;
  /** The learner already completed at least one lesson. */
  hasStarted: boolean;
}

/** First unfinished lesson in course order (the "continue" target); undefined before hydration. */
export const useNextLesson = (sections: Section[]): NextLesson | undefined => {
  const isHydrated = useHydrated();
  const lessons = useProgressStore((s) => s.lessons);
  if (!isHydrated) return undefined;
  const hasStarted = Object.keys(lessons).length > 0;
  for (const section of sections) {
    const index = section.lessons.findIndex((l) => !lessons[lessonKey(section.id, l.id)]);
    if (index >= 0)
      return { sectionId: section.id, lessonId: section.lessons[index].id, number: index + 1, hasStarted };
  }
  return undefined;
};
