import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { Namespace, asLocale } from "@/config/i18n";
import type { Section } from "@/types/content";
import { getSectionSummaries } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { SectionGrid } from "@/features/curriculum/section-grid";

interface LearnPageProps {
  sections: Section[];
}

export default function LearnPage({ sections }: LearnPageProps) {
  const { t } = useTranslation(Namespace.Curriculum);
  return (
    <>
      <PageHead title={t("page.title")} description={t("page.description")} />
      <PageContainer>
        <PageHeading eyebrow={t("page.eyebrow")} title={t("page.title")} description={t("page.description")} />
        <SectionGrid sections={sections} />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps<LearnPageProps> = async ({ locale }) => ({
  props: {
    sections: getSectionSummaries(asLocale(locale)),
    ...(await loadTranslations(locale, [Namespace.Curriculum])),
  },
});
