import type { Section } from "@/types/content";
import { lessonKey } from "@/lib/content/curriculum";
import { useProgressStore } from "@/stores/progress-store";
import { useHydrated } from "@/hooks/use-hydrated";

export const useSectionProgress = (section: Section) => {
  const isHydrated = useHydrated();
  const lessons = useProgressStore((s) => s.lessons);
  const done = isHydrated ? section.lessons.filter((l) => lessons[lessonKey(section.id, l.id)]).length : 0;
  const total = section.lessons.length;
  return { done, total, ratio: total > 0 ? done / total : 0 };
};
