import { useTranslation } from "next-i18next/pages";
import { motion } from "motion/react";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { LetterForm } from "@/components/arabic/letter-form";
import { ShapedWord } from "@/components/arabic/shaped-word";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { WordCaption } from "@/features/activities/shared/word-caption";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { PositionRule } from "@/features/activities/shared/explain/position-rule";
import { analyzeText, toRenderClusters } from "@/lib/arabic/shaping";
import type { LetterPosition } from "@/types/content";
import { generatePositionPredict } from "@/features/activities/position-predict/generate";

/** Dashed, pulsing placeholder that stands where the hidden letter would be. */
function MaskSlot() {
  return (
    <motion.span
      aria-hidden
      className="mx-1 inline-block h-[0.9em] w-[0.8em] translate-y-[0.1em] rounded-lg border-2 border-dashed border-primary/60 bg-primary/10"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    />
  );
}

/** The letter written right before the masked slot (undefined at the start of the word). */
const previousLetterOf = (text: string, slotIndex: number) => {
  const clusters = toRenderClusters(analyzeText(text));
  const at = clusters.findIndex((c) => c[0].index === slotIndex);
  return at > 0 ? clusters[at - 1][0].letter : undefined;
};

export function PositionPredictActivity({
  params,
  activityKey,
  onComplete,
}: ActivityComponentProps<"position-predict">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generatePositionPredict(params.wordIds, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAnswering = session.phase === SessionPhase.Answering;

  return (
    <ActivityShell
      type={ActivityType.PositionPredict}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">
            {t("positionPredict.reveal", {
              letter: t(`letters:${q.letter.id}.name`),
              position: t(`common:positions.${q.position}`),
            })}
          </span>
          <PositionRule
            letter={q.letter}
            position={q.position}
            previous={previousLetterOf(q.word.ar, q.slotIndex)}
            chosen={(session.selectedAnswer as LetterPosition | null) ?? undefined}
          />
        </div>
      }
    >
      <div className="flex flex-col items-center gap-6">
        <p className="text-sm text-muted-foreground">
          {t("positionPredict.ask", { letter: t(`letters:${q.letter.id}.name`) })}
        </p>
        <PromptCard className="content-center gap-3">
          <ShapedWord
            text={q.word.ar}
            size="display"
            isColored={!isAnswering}
            clusterClassName={(cluster) =>
              cn(!isAnswering && cluster[0].index === q.slotIndex && "rounded-lg bg-primary/10 px-1")
            }
            wrapCluster={(cluster, node) => (isAnswering && cluster[0].index === q.slotIndex ? <MaskSlot /> : node)}
          />
          <WordCaption word={q.word} />
        </PromptCard>
        <motion.div className="w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={Spring.gentle}>
          <ChoiceGrid
            columns={columnsFor(q.choices.length)}
            selectedId={session.selectedAnswer}
            correctId={q.position}
            onSelect={(id) => session.submit(id === q.position, id)}
            choices={q.choices.map((position) => ({
              id: position,
              label: t(`common:positions.${position}`),
              content: <LetterForm letter={q.letter} position={position} size="xl" isColored={!isAnswering} />,
            }))}
          />
        </motion.div>
      </div>
    </ActivityShell>
  );
}
