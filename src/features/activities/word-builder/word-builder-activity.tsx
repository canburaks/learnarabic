import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ShapedWord } from "@/components/arabic/shaped-word";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import type { ActivityComponentProps } from "@/features/activities/types";
import { generateWordBuilder } from "@/features/activities/word-builder/generate";
import { BuilderFeedback } from "@/features/activities/word-builder/builder-feedback";
import { PICKED_SEPARATOR, WordBuilderQuestionView } from "@/features/activities/word-builder/word-builder-question";

export function WordBuilderActivity({ params, activityKey, onComplete }: ActivityComponentProps<"word-builder">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateWordBuilder(params.wordIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;

  return (
    <ActivityShell
      type={ActivityType.WordBuilder}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            {t("wordBuilder.answerIs")}
            <ShapedWord text={q.word.voweled} size="base" respectHarakatSetting />
          </span>
          {session.lastAnswerCorrect === false && session.selectedAnswer && (
            <BuilderFeedback target={q.target} pickedLetterIds={session.selectedAnswer.split(PICKED_SEPARATOR)} />
          )}
        </div>
      }
    >
      <WordBuilderQuestionView
        key={q.id}
        question={q}
        isAnswering={session.phase === SessionPhase.Answering}
        onSubmit={(isCorrect, picked) => session.submit(isCorrect, picked)}
      />
    </ActivityShell>
  );
}
