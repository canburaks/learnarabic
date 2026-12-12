import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, Namespace, asLocale } from "@/config/i18n";
import type { Section } from "@/types/content";
import { getSectionSummaries } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { TodayView } from "@/features/review/today-view";

interface TodayPageProps {
  sections: Section[];
}

export default function TodayPage({ sections }: TodayPageProps) {
  const { t } = useTranslation(Namespace.Review);
  return (
    <>
      <PageHead title={t("page.title")} description={t("page.description")} isIndexable={false} />
      <PageContainer>
        <PageHeading title={t("page.title")} description={t("page.description")} />
        <TodayView sections={sections} />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps<TodayPageProps> = async ({ locale }) => ({
  props: {
    sections: getSectionSummaries(asLocale(locale)),
    ...(await loadTranslations(locale, [
      ...LEARNING_NAMESPACES,
      Namespace.Review,
      Namespace.Progress,
      Namespace.Practice,
    ])),
  },
});
