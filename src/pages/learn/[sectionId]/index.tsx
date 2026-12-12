import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { LOCALES, Namespace, sectionNamespace, asLocale } from "@/config/i18n";
import { Routes } from "@/config/routes";
import type { Section } from "@/types/content";
import { getSection, getSectionSummaries } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { ACCENT_CLASSES } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer } from "@/components/layout/page-container";
import { LessonList } from "@/features/curriculum/lesson-list";
import { useSectionProgress } from "@/features/curriculum/use-section-progress";
import { SectionGuide } from "@/features/curriculum/section-guide";
import { SectionPathHint } from "@/features/curriculum/section-path-hint";

interface SectionPageProps {
  section: Section;
  /** First section of the course ("start here"). */
  isFirst: boolean;
}

export default function SectionPage({ section, isFirst }: SectionPageProps) {
  const ns = sectionNamespace(section.id);
  const { t } = useTranslation([Namespace.Curriculum, Namespace.Common, ns]);
  const accent = ACCENT_CLASSES[section.accent];
  const { done, total, ratio } = useSectionProgress(section);
  const title = t(`sections.${section.id}.title`);
  return (
    <>
      <PageHead title={t(`${ns}:page.metaTitle`)} description={t(`${ns}:page.metaDescription`)} />
      <PageContainer className="max-w-3xl">
        <Link
          href={Routes.learn()}
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          {t("page.title")}
        </Link>
        <header className="mb-10 flex flex-col gap-5">
          <span className={cn("grid size-14 place-items-center rounded-2xl", accent.softBg, accent.text)}>
            <DynamicIcon name={section.icon} className="size-7" />
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="text-lg text-muted-foreground">{t(`sections.${section.id}.description`)}</p>
          <SectionPathHint section={section} isFirst={isFirst} className="text-sm" />
          <div className="flex items-center gap-3">
            <Progress value={ratio * 100} className="h-1.5 flex-1" />
            <span className="text-sm text-muted-foreground tabular-nums">
              {t("common:progress.lessons", { done, total })}
            </span>
          </div>
        </header>
        <LessonList section={section} />
        <SectionGuide sectionId={section.id} />
      </PageContainer>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: LOCALES.flatMap((locale) => getSectionSummaries(locale).map((s) => ({ params: { sectionId: s.id }, locale }))),
  fallback: false,
});

export const getStaticProps: GetStaticProps<SectionPageProps> = async ({ locale, params }) => {
  const sectionId = String(params?.sectionId);
  const audience = asLocale(locale);
  const section = getSectionSummaries(audience).find((s) => s.id === sectionId);
  if (!section || !getSection(sectionId, audience)) return { notFound: true };
  return {
    props: {
      section,
      isFirst: getSectionSummaries(audience)[0]?.id === sectionId,
      ...(await loadTranslations(locale, [Namespace.Curriculum, Namespace.Lesson, sectionNamespace(sectionId)])),
    },
  };
};
