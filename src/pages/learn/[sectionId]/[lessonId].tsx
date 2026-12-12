import type { GetStaticPaths, GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, LOCALES, sectionNamespace, asLocale } from "@/config/i18n";
import type { Lesson, Section } from "@/types/content";
import {
  type LessonRef,
  getAdjacentLessons,
  getLesson,
  getLessonSequence,
  getSectionSummaries,
} from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import type { PageLocalesProps } from "@/components/layout/site-layout";
import { LessonView } from "@/features/lesson/lesson-view";

interface LessonPageProps extends PageLocalesProps {
  section: Section;
  lesson: Lesson;
  next: LessonRef | null;
  prev: LessonRef | null;
}

export default function LessonPage({ section, lesson, next, prev, pageLocales }: LessonPageProps) {
  const ns = sectionNamespace(section.id);
  const { t } = useTranslation(ns);
  return (
    <>
      <PageHead
        title={t(`lessons.${lesson.id}.title`)}
        description={t(`lessons.${lesson.id}.summary`)}
        locales={pageLocales}
        isIndexable={false}
      />
      <LessonView
        key={`${section.id}/${lesson.id}`}
        section={section}
        lesson={lesson}
        next={next ?? undefined}
        prev={prev ?? undefined}
      />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  // Each locale builds only the lessons its audience sees (tr-only lessons have no /en page).
  paths: LOCALES.flatMap((locale) =>
    getLessonSequence(locale).map(({ sectionId, lessonId }) => ({ params: { sectionId, lessonId }, locale })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LessonPageProps> = async ({ locale, params }) => {
  const sectionId = String(params?.sectionId);
  const lessonId = String(params?.lessonId);
  const audience = asLocale(locale);
  const lesson = getLesson(sectionId, lessonId, audience);
  const section = getSectionSummaries(audience).find((s) => s.id === sectionId);
  if (!lesson || !section) return { notFound: true };
  const { next, prev } = getAdjacentLessons(sectionId, lessonId, audience);
  return {
    props: {
      section,
      lesson,
      next: next ?? null,
      pageLocales: LOCALES.filter((l) => Boolean(getLesson(sectionId, lessonId, l))),
      prev: prev ?? null,
      ...(await loadTranslations(locale, [...LEARNING_NAMESPACES, sectionNamespace(sectionId)])),
    },
  };
};
