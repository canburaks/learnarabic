import { useTranslation } from "next-i18next/pages";

/** Optional lesson-level texts (goals as lines, recap) from the section namespace. */
export const useLessonText = (namespace: string, lessonId: string) => {
  const { t, i18n } = useTranslation(namespace);
  const read = (field: string) => {
    const key = `lessons.${lessonId}.${field}`;
    return i18n.exists(key, { ns: namespace }) ? t(key) : undefined;
  };
  const goals = (read("goals") ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return { goals, recap: read("recap") };
};
