import type { GetStaticProps } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { loadTranslations } from "@/lib/i18n/translations";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHead } from "@/components/layout/page-head";
import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { ProgressStats } from "@/features/progress/progress-stats";
import { LetterMasteryGrid } from "@/features/progress/letter-mastery-grid";
import { ResetProgressDialog } from "@/features/progress/reset-progress-dialog";
import { StreakCard } from "@/features/progress/streak-card";
import { MilestoneList } from "@/features/progress/milestone-list";
import { StageBreakdown } from "@/features/progress/stage-breakdown";
import { useReviewQueue } from "@/features/review/use-review-queue";

export default function ProgressPage() {
  const { t } = useTranslation(Namespace.Progress);
  const queue = useReviewQueue();
  return (
    <>
      <PageHead title={t("page.title")} description={t("page.description")} isIndexable={false} />
      <PageContainer>
        <PageHeading title={t("page.title")} description={t("page.description")} />
        {queue.isReady ? (
          <div className="flex flex-col gap-12">
            <ProgressStats />
            {queue.stats.due > 0 && (
              <div className="flex flex-wrap items-center gap-3 rounded-3xl border bg-primary/5 p-4">
                <span className="text-sm font-medium">{t("dueBanner", { count: queue.stats.due })}</span>
                <Button size="sm" className="ml-auto" asChild>
                  <Link href={Routes.today()}>
                    {t("dueAction")}
                    <ArrowRightIcon />
                  </Link>
                </Button>
              </div>
            )}
            <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
              <StreakCard streak={queue.streak} />
              <MilestoneList milestones={queue.milestones} />
            </div>
            <StageBreakdown items={queue.items} now={queue.now} />
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold">{t("mastery.title")}</h2>
              <p className="text-sm text-muted-foreground">{t("mastery.description")}</p>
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
