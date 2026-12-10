import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { loadTranslations } from "@/lib/i18n/translations";
import { useHydrated } from "@/hooks/use-hydrated";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { ProgressStats } from "@/features/progress/progress-stats";
import { LetterMasteryGrid } from "@/features/progress/letter-mastery-grid";
import { ResetProgressDialog } from "@/features/progress/reset-progress-dialog";

export default function ProgressPage() {
  const { t } = useTranslation(Namespace.Progress);
  const isHydrated = useHydrated();
  return (
    <>
      <PageHead title={t("page.title")} description={t("page.description")} />
      <PageContainer>
        <PageHeading title={t("page.title")} description={t("page.description")} />
        {isHydrated ? (
          <div className="flex flex-col gap-12">
            <ProgressStats />
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold">{t("mastery.title")}</h2>
              <p className="text-muted-foreground text-sm">{t("mastery.description")}</p>
              <LetterMasteryGrid />
            </section>
            <div>
              <ResetProgressDialog />
            </div>
          </div>
        ) : (
          <Skeleton className="h-64 w-full rounded-3xl" />
        )}
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await loadTranslations(locale, [Namespace.Progress, Namespace.Letters])) },
});
