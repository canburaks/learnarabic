import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { LetterForm } from "@/components/arabic/letter-form";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { LetterContrast, LetterReinforce } from "@/features/activities/shared/explain/letter-contrast";
import { getLetter } from "@/lib/content/letters";
import { generateLetterRecognize } from "@/features/activities/letter-recognize/generate";

export function LetterRecognizeActivity({
  params,
  activityKey,
  onComplete,
}: ActivityComponentProps<"letter-recognize">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateLetterRecognize(params.letterIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAnswering = session.phase === SessionPhase.Answering;
  const chosenId = session.selectedAnswer;
  const chosenLetter = chosenId && chosenId !== q.letter.id ? getLetter(chosenId) : undefined;

  return (
    <ActivityShell
      type={ActivityType.LetterRecognize}
      session={session}
      feedback={
        chosenLetter ? (
          <LetterContrast correct={q.letter} chosen={chosenLetter} position={q.position} />
        ) : (
          <LetterReinforce letter={q.letter} />
        )
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard>
          <LetterForm letter={q.letter} position={q.position} size="hero" isColored={!isAnswering} />
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={columnsFor(q.choiceIds.length)}
            selectedId={session.selectedAnswer}
            correctId={q.letter.id}
            onSelect={(id) => session.submit(id === q.letter.id, id)}
            choices={q.choiceIds.map((id) => ({
              id,
              content: t(`letters:${id}.name`),
              label: t(`letters:${id}.name`),
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
