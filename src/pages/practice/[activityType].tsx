import type { GetStaticPaths, GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import type { ActivityType } from "@/types/content";
import { LEARNING_NAMESPACES, LOCALES, Namespace } from "@/config/i18n";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer } from "@/components/layout/page-container";
import { ALL_ACTIVITY_TYPES, isActivityType } from "@/features/practice/constants";
import { PracticeActivityView } from "@/features/practice/practice-activity-view";

interface PracticeActivityPageProps {
  activityType: ActivityType;
}

export default function PracticeActivityPage({ activityType }: PracticeActivityPageProps) {
  const { t } = useTranslation(Namespace.Activities);
  return (
    <>
      <PageHead
        title={t(`types.${activityType}.title`)}
        description={t(`types.${activityType}.description`)}
        isIndexable={false}
      />
      <PageContainer className="max-w-3xl">
        <PracticeActivityView type={activityType} />
      </PageContainer>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: LOCALES.flatMap((locale) => ALL_ACTIVITY_TYPES.map((activityType) => ({ params: { activityType }, locale }))),
  fallback: false,
});

export const getStaticProps: GetStaticProps<PracticeActivityPageProps> = async ({ locale, params }) => {
  const activityType = String(params?.activityType ?? "");
  if (!isActivityType(activityType)) return { notFound: true };
  return {
    props: {
      activityType,
      ...(await loadTranslations(locale, [...LEARNING_NAMESPACES, Namespace.Practice])),
    },
  };
};
