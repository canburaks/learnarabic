import { useEffect, useState } from "react";
import { EyeIcon, Volume2Icon } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType, ItemKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { Button } from "@/components/ui/button";
import { ArabicText, type ArabicSize } from "@/components/arabic/arabic-text";
import { useAudio } from "@/hooks/use-audio";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { type ListenItem } from "@/features/activities/listen-pick/items";
import { ListenFeedback } from "@/features/activities/shared/explain/listen-feedback";
import { generateListenPick } from "@/features/activities/listen-pick/generate";
import { useAudience } from "@/hooks/use-audience";

const CHOICE_SIZE: Record<ItemKind, ArabicSize> = {
  [ItemKind.Letter]: "xl",
  [ItemKind.Word]: "lg",
  [ItemKind.Phrase]: "base",
  [ItemKind.Number]: "lg",
  [ItemKind.Diacritic]: "xl",
  [ItemKind.Contrast]: "xl",
  [ItemKind.Loan]: "lg",
  [ItemKind.FalseFriend]: "lg",
};

function ItemHint({ item }: { item: ListenItem }) {
  const { t } = useTranslation(Namespace.Activities);
  return <span className="text-3xl font-bold tracking-tight">{item.hintKey ? t(item.hintKey) : item.hintText}</span>;
}

export function ListenPickActivity({ params, activityKey, onComplete }: ActivityComponentProps<"listen-pick">) {
  const { t } = useTranslation(Namespace.Activities);
  const { canPlay, play } = useAudio();
  const audience = useAudience();
  /** Id of the question whose transliteration hint the learner revealed. */
  const [hintQuestionId, setHintQuestionId] = useState<string | null>(null);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateListenPick(params.itemKind, params.itemIds, params.rounds, params.difficulty, audience),
  });
  const q = session.current;
  const isAnswering = session.phase === SessionPhase.Answering;

  // Autoplay each new question (best effort: browsers may block until the first tap).
  const questionId = q?.id;
  const speakText = q?.target.speakText;
  const isAudioAvailable = Boolean(speakText) && canPlay(speakText ?? "");
  useEffect(() => {
    if (isAudioAvailable && speakText) play(speakText, { shouldVary: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId, isAudioAvailable]);

  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAudioMode = isAudioAvailable;
  const isHintVisible = !isAudioMode || hintQuestionId === q.id || !isAnswering;
  const choiceSize = CHOICE_SIZE[q.target.kind];

  return (
    <ActivityShell
      type={ActivityType.ListenPick}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <ArabicText text={q.target.arabic} size="sm" respectHarakatSetting />
            <span className="font-semibold text-foreground">
              {q.target.hintKey ? t(q.target.hintKey) : q.target.hintText}
            </span>
          </span>
          <ListenFeedback target={q.target} chosen={q.choices.find((c) => c.id === session.selectedAnswer)} />
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t(isAudioMode ? "listenPick.askAudio" : "listenPick.askText")}>
          <div className="flex flex-col items-center gap-4">
            {isAudioMode && (
              <motion.div whileTap={{ scale: 0.94 }} transition={Spring.snappy}>
                <Button
                  size="lg"
                  className="h-16 rounded-full px-8 text-base"
                  onClick={() => play(q.target.speakText, { shouldVary: true })}
                >
                  <Volume2Icon className="size-6" />
                  {t("listenPick.play")}
                </Button>
              </motion.div>
            )}
            {isHintVisible ? (
              <ItemHint item={q.target} />
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setHintQuestionId(q.id)}>
                <EyeIcon />
                {t("listenPick.showHint")}
              </Button>
            )}
          </div>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={columnsFor(q.choices.length)}
            selectedId={session.selectedAnswer}
            correctId={q.target.id}
            onSelect={(id) => session.submit(id === q.target.id, id)}
            choices={q.choices.map((c) => ({
              id: c.id,
              label: c.arabic,
              content: <ArabicText text={c.arabic} size={choiceSize} respectHarakatSetting />,
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
