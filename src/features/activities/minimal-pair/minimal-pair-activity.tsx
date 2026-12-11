import { useEffect, useRef } from "react";
import { InfoIcon, Volume2Icon } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArabicText } from "@/components/arabic/arabic-text";
import { useAudio } from "@/hooks/use-audio";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import type { ActivityComponentProps } from "@/features/activities/types";
import {
  PairSide,
  type MinimalPairQuestion,
  generateMinimalPair,
  sideText,
} from "@/features/activities/minimal-pair/generate";

const SIDES = [PairSide.A, PairSide.B] as const;

function SideRow({
  q,
  side,
  isTarget,
  isChosen,
}: {
  q: MinimalPairQuestion;
  side: PairSide;
  isTarget: boolean;
  isChosen: boolean;
}) {
  const { t } = useTranslation(Namespace.Activities);
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border p-3",
        isTarget
          ? "border-success/60 bg-success/10"
          : isChosen
            ? "border-destructive/50 bg-destructive/8"
            : "border-transparent",
      )}
    >
      <ArabicText text={sideText(q, side)} size="lg" className="min-w-14 text-center" />
      <div className="flex flex-col gap-0.5 text-sm">
        <span className="text-muted-foreground">{t(`contrasts:${q.pair.id}.${side}`)}</span>
        {isTarget && <span className="font-semibold text-success">{t("minimalPair.targetSide")}</span>}
        {!isTarget && isChosen && <span className="font-semibold text-destructive">{t("minimalPair.yourChoice")}</span>}
      </div>
    </div>
  );
}

export function MinimalPairActivity({ params, activityKey, onComplete }: ActivityComponentProps<"minimal-pair">) {
  const { t } = useTranslation(Namespace.Activities);
  const { canPlay, play } = useAudio();
  const isPrimedRef = useRef(false);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateMinimalPair(params.pairIds, params.rounds),
  });
  const q = session.current;
  const targetText = q ? sideText(q, q.target) : "";
  const isAudio = Boolean(q) && canPlay(targetText);

  // After the learner's first tap (browsers need a gesture) every new question plays itself.
  const questionId = q?.id;
  useEffect(() => {
    if (!isPrimedRef.current || !isAudio || !targetText) return;
    try {
      play(targetText, { shouldVary: true });
    } catch {
      /* autoplay blocked: the replay button still works */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId]);

  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const chosen = session.selectedAnswer as PairSide | null;

  const replay = () => {
    isPrimedRef.current = true;
    play(targetText, { shouldVary: true });
  };
  const choose = (side: string) => {
    isPrimedRef.current = true;
    session.submit(side === q.target, side);
  };

  return (
    <ActivityShell
      type={ActivityType.MinimalPair}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold">{t(`contrasts:${q.pair.id}.title`)}</span>
          {SIDES.map((side) => (
            <SideRow
              key={side}
              q={q}
              side={side}
              isTarget={side === q.target}
              isChosen={chosen === side && chosen !== q.target}
            />
          ))}
        </div>
      }
    >
      <div className="flex flex-col items-center gap-6">
        <PromptCard label={t(isAudio ? "minimalPair.askAudio" : "minimalPair.askCue")}>
          {isAudio ? (
            <motion.div whileTap={{ scale: 0.94 }} transition={Spring.snappy}>
              <Button
                type="button"
                size="lg"
                className="size-24 rounded-full"
                onClick={replay}
                aria-label={t("minimalPair.play")}
              >
                <Volume2Icon className="size-10" />
              </Button>
            </motion.div>
          ) : (
            <p className="max-w-md text-center text-lg font-medium text-balance">
              {t(`contrasts:${q.pair.id}.${q.target}`)}
            </p>
          )}
          {!isAudio && (
            <p className="flex items-start gap-2 text-center text-xs text-muted-foreground">
              <InfoIcon className="mt-0.5 size-4 shrink-0" />
              <span>{t("minimalPair.noAudioNote")}</span>
            </p>
          )}
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={2}
            selectedId={session.selectedAnswer}
            correctId={q.target}
            onSelect={choose}
            itemClassName="min-h-28"
            choices={SIDES.map((side) => ({
              id: side,
              label: sideText(q, side),
              content: (
                <div className="flex flex-col items-center gap-1">
                  <ArabicText text={sideText(q, side)} size="xl" />
                  {isAudio && (
                    <span className="text-xs font-normal text-muted-foreground">
                      {t(`contrasts:${q.pair.id}.${side}`)}
                    </span>
                  )}
                </div>
              ),
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
