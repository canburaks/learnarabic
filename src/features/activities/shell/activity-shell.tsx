import { type ReactNode, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightIcon, CheckCircle2Icon, XCircleIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";
import { Namespace } from "@/config/i18n";
import { Duration, Ease } from "@/config/motion";
import type { ActivityType } from "@/types/content";
import type { QuestionBase } from "@/features/activities/types";
import { type ActivitySession, SessionPhase } from "@/features/activities/shell/use-activity-session";
import { ActivitySummary } from "@/features/activities/shell/activity-summary";
import { useIsActivityActive } from "@/features/activities/shell/activity-active-context";

const KEY_CONTINUE = "Enter";

interface ActivityShellProps<Q extends QuestionBase> {
  type: ActivityType;
  session: ActivitySession<Q>;
  /** Question UI for `session.current`. */
  children: ReactNode;
  /** Extra explanation shown in the feedback bar (e.g. the correct form in a word). */
  feedback?: ReactNode;
  className?: string;
}

/** Frame shared by all quiz activities: header, progress, animated question, feedback, summary. */
export function ActivityShell<Q extends QuestionBase>({
  type,
  session,
  children,
  feedback,
  className,
}: ActivityShellProps<Q>) {
  const { t } = useTranslation(Namespace.Activities);
  const { phase, index, total, lastAnswerCorrect, next } = session;

  const isActive = useIsActivityActive();
  useEffect(() => {
    if (!isActive) return;
    if (phase !== SessionPhase.Feedback) return;
    const onKey = (e: KeyboardEvent) => e.key === KEY_CONTINUE && next();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive, phase, next]);

  const progressValue = ((index + (phase === SessionPhase.Answering ? 0 : 1)) / Math.max(total, 1)) * 100;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-semibold">{t(`types.${type}.title`)}</h3>
            {phase !== SessionPhase.Summary && (
              <span className="text-sm text-muted-foreground tabular-nums">
                {t("progress.counter", { current: index + 1, total })}
              </span>
            )}
          </div>
          {phase !== SessionPhase.Summary && (
            <>
              <p className="text-sm text-muted-foreground">{t(`types.${type}.instruction`)}</p>
              <Progress value={progressValue} className="h-1.5" />
            </>
          )}
        </header>

        {phase === SessionPhase.Summary ? (
          <ActivitySummary correct={session.correctCount} total={total} onRestart={session.restart} />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: Duration.base, ease: Ease.standard }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        )}

        <AnimatePresence>
          {phase === SessionPhase.Feedback && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: Duration.fast, ease: Ease.standard }}
              role="status"
              className={cn(
                "flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center",
                lastAnswerCorrect ? "border-success/40 bg-success/10" : "border-destructive/40 bg-destructive/8",
              )}
            >
              <div className="flex flex-1 items-start gap-3">
                {lastAnswerCorrect ? (
                  <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-success" />
                ) : (
                  <XCircleIcon className="mt-0.5 size-5 shrink-0 text-destructive" />
                )}
                <div className="flex flex-col gap-1">
                  <span className="font-semibold">
                    {t(lastAnswerCorrect ? "feedback.correct" : "feedback.incorrect")}
                  </span>
                  {feedback}
                </div>
              </div>
              <Button onClick={next} className="self-end sm:self-center">
                {t(index + 1 < total ? "actions.continue" : "actions.finish")}
                <ArrowRightIcon />
                <Kbd className="hidden sm:inline-flex">{t("keys.enter")}</Kbd>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
