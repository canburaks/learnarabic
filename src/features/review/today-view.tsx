import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, BookOpenCheckIcon, CalendarClockIcon, PartyPopperIcon, RotateCcwIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { ReviewConfig } from "@/config/learning";
import type { ActivitySpec, Section } from "@/types/content";
import { formatRelativeTime } from "@/lib/i18n/relative-time";
import { useNextLesson } from "@/features/curriculum/use-next-lesson";
import { SmartReviewRunner } from "@/features/practice/smart-review/smart-review-runner";
import { StreakCard } from "@/features/progress/streak-card";
import { MilestoneList } from "@/features/progress/milestone-list";
import { useReviewQueue } from "@/features/review/use-review-queue";
import { buildReviewSession } from "@/features/review/build-review-session";
import { useProgressStore } from "@/stores/progress-store";

const SessionState = {
  Idle: "idle",
  Running: "running",
  Finished: "finished",
} as const;
type SessionState = (typeof SessionState)[keyof typeof SessionState];

/**
 * The daily entry point (docs/LEARNING-STRATEGY.md → P2): due reviews first, then
 * one new lesson; streak and can-do milestones alongside.
 */
export function TodayView({ sections }: { sections: Section[] }) {
  const { t, i18n } = useTranslation([Namespace.Review, Namespace.Curriculum]);
  const queue = useReviewQueue();
  const next = useNextLesson(sections);
  const [session, setSession] = useState<SessionState>(SessionState.Idle);
  const [steps, setSteps] = useState<ActivitySpec[]>([]);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [sessionStart, setSessionStart] = useState(0);
  const dueCount = queue.due.length;
  const hasMetItems = queue.stats.seen > 0;

  const nextDueLabel = useMemo(
    () => (queue.stats.nextDueAt ? formatRelativeTime(queue.stats.nextDueAt, queue.now, i18n.language) : undefined),
    [queue.stats.nextDueAt, queue.now, i18n.language],
  );

  const startReview = () => {
    setSteps(buildReviewSession(queue.due));
    setReviewedCount(dueCount);
    setSessionStart(Date.now());
    setSession(SessionState.Running);
  };
  const finishReview = () => {
    // Count items actually answered this session ("kind:id"), not everything that was due.
    const answered = new Set(
      Object.entries(useProgressStore.getState().mastery)
        .filter(([, record]) => record.lastSeenAt >= sessionStart)
        .map(([key]) => key.split(":").slice(0, 2).join(":")),
    );
    setReviewedCount(answered.size);
    queue.refresh();
    setSession(SessionState.Finished);
  };

  if (!queue.isReady) return <Skeleton className="h-72 w-full rounded-3xl" />;

  if (session === SessionState.Running && steps.length > 0) {
    return (
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <h2 className="text-xl font-semibold">{t("review.runningTitle", { count: reviewedCount })}</h2>
        <SmartReviewRunner steps={steps} onExit={finishReview} />
      </section>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        {/* 1 — Review first */}
        <section className="flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <RotateCcwIcon className="size-5 text-primary" />
            <h2 className="text-lg font-semibold">{t("review.title")}</h2>
            <span className="ml-auto text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {t("review.stepLabel")}
            </span>
          </div>
          {session === SessionState.Finished && (
            <p className="flex items-center gap-2 rounded-2xl bg-success/10 p-3 text-sm text-foreground">
              <PartyPopperIcon className="size-4 shrink-0 text-success" />
              {reviewedCount > 0 ? t("review.done", { count: reviewedCount }) : t("review.paused")}
            </p>
          )}
          {dueCount > 0 ? (
            <>
              <p className="text-3xl font-bold tabular-nums">{t("review.dueCount", { count: dueCount })}</p>
              <p className="text-sm text-muted-foreground">
                {t("review.dueHint", { cap: ReviewConfig.dailyReviewCap })}
              </p>
              <Button size="lg" className="self-start" onClick={startReview}>
                {t("review.start")}
                <ArrowRightIcon />
              </Button>
            </>
          ) : hasMetItems ? (
            <div className="flex flex-col gap-2">
              <p className="text-lg font-medium">{t("review.caughtUp")}</p>
              {nextDueLabel && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarClockIcon className="size-4" />
                  {t("review.nextDue", { when: nextDueLabel })}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{t("review.empty")}</p>
          )}
          <p className="border-t pt-3 text-sm leading-relaxed text-pretty text-muted-foreground">{t("review.how")}</p>
        </section>

        {/* 2 — Then something new */}
        <section className="flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <BookOpenCheckIcon className="size-5 text-primary" />
            <h2 className="text-lg font-semibold">{t("newLesson.title")}</h2>
            <span className="ml-auto text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {t("newLesson.stepLabel")}
            </span>
          </div>
          {next ? (
            <>
              <p className="text-sm text-muted-foreground">
                {t("newLesson.hint", {
                  section: t(`curriculum:sections.${next.sectionId}.title`),
                  number: next.number,
                })}
              </p>
              {dueCount > 0 && <p className="text-sm text-muted-foreground">{t("newLesson.afterReview")}</p>}
              <Button size="lg" variant={dueCount > 0 ? "outline" : "default"} className="self-start" asChild>
                <Link href={Routes.lesson(next.sectionId, next.lessonId)}>
                  {t(next.hasStarted || hasMetItems ? "newLesson.continue" : "newLesson.start")}
                  <ArrowRightIcon />
                </Link>
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{t("newLesson.allDone")}</p>
          )}
        </section>
      </div>

      <aside className="flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-3">
          {(["learned", "learning", "due"] as const).map((key) => (
            <div key={key} className="flex flex-col gap-1 rounded-2xl border bg-card p-3 text-center">
              <span className="text-2xl font-bold tabular-nums">{queue.stats[key]}</span>
              <span className="text-xs text-muted-foreground">{t(`stats.${key}`)}</span>
            </div>
          ))}
        </div>
        <StreakCard streak={queue.streak} />
        <MilestoneList milestones={queue.milestones} />
      </aside>
    </div>
  );
}
