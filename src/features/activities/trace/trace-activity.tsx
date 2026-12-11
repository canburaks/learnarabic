import { useState } from "react";
import { SkipForwardIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { LearningConfig } from "@/config/learning";
import { Button } from "@/components/ui/button";
import { TracePad } from "@/features/glyph";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { ActivityConfig } from "@/features/activities/shared/constants";
import type { ActivityComponentProps } from "@/features/activities/types";
import { TraceReminder } from "@/features/activities/shared/explain/trace-reminder";
import { generateTrace } from "@/features/activities/trace/generate";

export function TraceActivity({ params, activityKey, onComplete }: ActivityComponentProps<"trace">) {
  const { t } = useTranslation(Namespace.Activities);
  const [coverage, setCoverage] = useState<number | null>(null);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateTrace(params.letterId, params.positions, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAnswering = session.phase === SessionPhase.Answering;

  const onScored = (value: number) => {
    if (!isAnswering) return;
    setCoverage(value);
    session.submit(value >= LearningConfig.traceCoverageGoal);
  };

  return (
    <ActivityShell
      type={ActivityType.Trace}
      session={session}
      feedback={
        coverage !== null && (
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">
              {t("trace.coverage", { percent: Math.round(coverage * ActivityConfig.percentBase) })}
            </span>
            <TraceReminder letter={q.letter} position={q.position} isCorrect={session.lastAnswerCorrect === true} />
          </div>
        )
      }
    >
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">
          {t("trace.ask", { letter: t(`letters:${q.letter.id}.name`), position: t(`common:positions.${q.position}`) })}
        </p>
        <PromptCard className="min-h-72">
          <TracePad key={q.id} letter={q.letter} position={q.position} onScored={onScored} />
        </PromptCard>
        {isAnswering && (
          <Button
            variant="ghost"
            onClick={() => {
              setCoverage(0);
              session.submit(false);
            }}
          >
            <SkipForwardIcon />
            {t("actions.skip")}
          </Button>
        )}
      </div>
    </ActivityShell>
  );
}
