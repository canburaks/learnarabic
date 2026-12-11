import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { LEARNING_NAMESPACES, Namespace } from "@/config/i18n";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { AlphabetExplorer } from "@/features/alphabet/alphabet-explorer";

export default function AlphabetPage() {
  const { t } = useTranslation(Namespace.Alphabet);
  return (
    <>
      <PageHead title={t("explorer.title")} description={t("explorer.description")} />
      <PageContainer>
        <PageHeading
          eyebrow={t("explorer.eyebrow")}
          title={t("explorer.title")}
          description={t("explorer.description")}
        />
        <AlphabetExplorer />
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await loadTranslations(locale, LEARNING_NAMESPACES)) },
});
