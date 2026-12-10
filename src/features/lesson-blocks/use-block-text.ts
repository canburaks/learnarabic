import { useTranslation } from "next-i18next/pages";
import type { BlockContext } from "@/features/lesson-blocks/types";

/**
 * Optional localized title/body for a block:
 * <section ns> → lessons.<lessonId>.blocks.<blockId>.title | .body
 */
export const useBlockText = (context: BlockContext, blockId: string) => {
  const { t, i18n } = useTranslation(context.namespace);
  const base = `lessons.${context.lessonId}.blocks.${blockId}`;
  const read = (field: string) => {
    const key = `${base}.${field}`;
    return i18n.exists(key, { ns: context.namespace }) ? t(key) : undefined;
  };
  return { title: read("title"), body: read("body") };
};
