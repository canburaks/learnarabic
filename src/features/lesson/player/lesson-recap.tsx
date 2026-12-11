import Link from "next/link";
import { ArrowRightIcon, CalendarClockIcon, CheckIcon, NotebookPenIcon, RotateCcwIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Button } from "@/components/ui/button";
import { RichParagraphs } from "@/features/lesson-blocks/block-frame";
import { MixedText } from "@/components/arabic/mixed-text";
import type { LessonRef } from "@/lib/content/curriculum";

export interface PendingActivity {
  stepIndex: number;
  label: string;
}

interface LessonRecapProps {
  recap?: string;
  goals: string[];
  isDone: boolean;
  /** Every activity finished. */
  canComplete: boolean;
  hasPassed: boolean;
  percent: number;
  pending: PendingActivity[];
  next?: LessonRef;
  onComplete: () => void;
  onJump: (stepIndex: number) => void;
}

/** Final step: what you learned, how you did, and where to go next. */
export function LessonRecap({
  recap,
  goals,
  isDone,
  canComplete,
  hasPassed,
  percent,
  pending,
  next,
  onComplete,
  onJump,
}: LessonRecapProps) {
  const { t } = useTranslation(Namespace.Lesson);
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight sm:text-2xl">
          <NotebookPenIcon className="size-5 text-primary" />
          {t("player.recapTitle")}
        </h2>
        {recap && <RichParagraphs text={recap} />}
        {goals.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {t("player.checkGoals")}
            </p>
            <ul className="flex flex-col gap-1.5">
              {goals.map((goal) => (
                <li key={goal} className="flex gap-2 text-sm leading-relaxed">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />
                  <span>
                    <MixedText text={goal} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-3xl border bg-muted/40 p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">
          {isDone
            ? t("player.doneMessage")
            : canComplete
              ? t(hasPassed ? "footer.ready" : "footer.retry", { percent })
              : t("player.pendingMessage")}
        </p>
        {canComplete && (
          <p className="flex flex-wrap items-center gap-2 rounded-2xl border bg-card p-3 text-sm">
            <CalendarClockIcon className="size-4 shrink-0 text-primary" />
            <span className="flex-1">{t("player.reviewNote")}</span>
            <Link href={Routes.today()} className="font-medium text-primary underline-offset-4 hover:underline">
              {t("player.reviewAction")}
            </Link>
          </p>
        )}
        {!canComplete && pending.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {pending.map((p) => (
              <li key={p.stepIndex}>
                <Button variant="outline" size="sm" onClick={() => onJump(p.stepIndex)}>
                  <RotateCcwIcon />
                  {p.label}
                </Button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center gap-3">
          {!isDone && (
            <Button disabled={!canComplete || !hasPassed} onClick={onComplete}>
              <CheckIcon />
              {t("complete")}
            </Button>
          )}
          {next && (
            <Button className="ml-auto" variant={isDone ? "default" : "outline"} asChild>
              <Link href={Routes.lesson(next.sectionId, next.lessonId)}>
                {t("nav.next")}
                <ArrowRightIcon />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
