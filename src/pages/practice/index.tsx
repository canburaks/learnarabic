import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, Namespace } from "@/config/i18n";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { PracticeHub } from "@/features/practice/hub/practice-hub";

export default function PracticePage() {
  const { t } = useTranslation(Namespace.Practice);
  return (
    <>
      <PageHead title={t("page.title")} description={t("page.description")} isIndexable={false} />
      <PageContainer>
        <PageHeading title={t("page.title")} description={t("page.description")} />
        <PracticeHub />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await loadTranslations(locale, [...LEARNING_NAMESPACES, Namespace.Practice])) },
});
