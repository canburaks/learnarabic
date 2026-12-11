import { useState } from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { LearningConfig } from "@/config/learning";
import { Button } from "@/components/ui/button";
import { LetterForm } from "@/components/arabic/letter-form";
import { TracePad } from "@/features/glyph";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { ActivityConfig } from "@/features/activities/shared/constants";
import type { ActivityComponentProps } from "@/features/activities/types";
import { generateWriteRecall } from "@/features/activities/write-recall/generate";

const RATING_GOT_IT = "got-it";
const RATING_NOT_YET = "not-yet";

/** Coverage of the drawing, remembered together with the question it belongs to. */
interface Scored {
  questionId: string;
  coverage: number;
}

export function WriteRecallActivity({ params, activityKey, onComplete }: ActivityComponentProps<"write-recall">) {
  const { t } = useTranslation(Namespace.Activities);
  const [scored, setScored] = useState<Scored | null>(null);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateWriteRecall(params.letterIds, params.positions, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAnswering = session.phase === SessionPhase.Answering;
  const coverage = scored?.questionId === q.id ? scored.coverage : null;
  const percent = coverage === null ? 0 : Math.round(coverage * ActivityConfig.percentBase);
  const isLowCoverage = coverage !== null && coverage < LearningConfig.traceCoverageGoal;
  const isRatedGood = session.selectedAnswer === RATING_GOT_IT;

  return (
    <ActivityShell
      type={ActivityType.WriteRecall}
      session={session}
      feedback={
        <div className="flex items-center gap-3">
          <LetterForm letter={q.letter} position={q.position} size="xl" />
          <div className="flex flex-col text-sm">
            <span className="font-semibold">
              {t("writeRecall.model", {
                letter: t(`letters:${q.letter.id}.name`),
                position: t(`common:positions.${q.position}`),
              })}
            </span>
            <span className="text-muted-foreground">{t("writeRecall.coverage", { percent })}</span>
            {isRatedGood && isLowCoverage && (
              <span className="text-muted-foreground">{t("writeRecall.lowCoverageNote")}</span>
            )}
            {!isRatedGood && <span className="text-muted-foreground">{t("writeRecall.notYetNote")}</span>}
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-lg font-semibold">
            {t("writeRecall.ask", {
              letter: t(`letters:${q.letter.id}.name`),
              position: t(`common:positions.${q.position}`),
            })}
          </p>
          <p className="max-w-md text-sm text-balance text-muted-foreground">{t(`letters:${q.letter.id}.sound`)}</p>
        </div>
        <PromptCard className="min-h-72">
          <TracePad
            key={q.id}
            letter={q.letter}
            position={q.position}
            isGuideHiddenUntilChecked
            hint={t("writeRecall.hint")}
            onScored={(value) => isAnswering && setScored({ questionId: q.id, coverage: value })}
          />
        </PromptCard>
        {isAnswering && coverage !== null && (
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-muted-foreground">{t("writeRecall.selfRate")}</p>
            <div className="flex gap-3">
              <Button type="button" onClick={() => session.submit(true, RATING_GOT_IT)}>
                <CheckIcon />
                {t("writeRecall.gotIt")}
              </Button>
              <Button type="button" variant="outline" onClick={() => session.submit(false, RATING_NOT_YET)}>
                <XIcon />
                {t("writeRecall.notYet")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </ActivityShell>
  );
}
