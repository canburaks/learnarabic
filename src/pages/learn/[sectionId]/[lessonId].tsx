import type { GetStaticPaths, GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, LOCALES, sectionNamespace } from "@/config/i18n";
import type { Lesson, Section } from "@/types/content";
import { type LessonRef, getAdjacentLessons, getLesson, getLessonSequence, getSectionSummaries } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { LessonView } from "@/features/lesson/lesson-view";

interface LessonPageProps {
  section: Section;
  lesson: Lesson;
  next: LessonRef | null;
  prev: LessonRef | null;
}

export default function LessonPage({ section, lesson, next, prev }: LessonPageProps) {
  const ns = sectionNamespace(section.id);
  const { t } = useTranslation(ns);
  return (
    <>
      <PageHead title={t(`lessons.${lesson.id}.title`)} description={t(`lessons.${lesson.id}.summary`)} />
      <LessonView key={`${section.id}/${lesson.id}`} section={section} lesson={lesson} next={next ?? undefined} prev={prev ?? undefined} />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getLessonSequence().flatMap(({ sectionId, lessonId }) =>
    LOCALES.map((locale) => ({ params: { sectionId, lessonId }, locale })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LessonPageProps> = async ({ locale, params }) => {
  const sectionId = String(params?.sectionId);
  const lessonId = String(params?.lessonId);
  const lesson = getLesson(sectionId, lessonId);
  const section = getSectionSummaries().find((s) => s.id === sectionId);
  if (!lesson || !section) return { notFound: true };
  const { next, prev } = getAdjacentLessons(sectionId, lessonId);
  return {
    props: {
      section,
      lesson,
      next: next ?? null,
      prev: prev ?? null,
      ...(await loadTranslations(locale, [...LEARNING_NAMESPACES, sectionNamespace(sectionId)])),
    },
  };
};
