import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import type { ActivityComponentProps } from "@/features/activities/types";
import { generateFindLetter } from "@/features/activities/find-letter/generate";
import { FindLetterQuestionView } from "@/features/activities/find-letter/find-letter-question";

export function FindLetterActivity({ params, activityKey, onComplete }: ActivityComponentProps<"find-letter">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateFindLetter(params.letterId, params.wordIds, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;

  return (
    <ActivityShell
      type={ActivityType.FindLetter}
      session={session}
      feedback={
        <span className="text-muted-foreground text-sm">
          {t("findLetter.reveal", { letter: t(`letters:${q.letter.id}.name`), count: q.targetIndexes.length })}
        </span>
      }
    >
      <FindLetterQuestionView
        key={q.id}
        question={q}
        isAnswering={session.phase === SessionPhase.Answering}
        onSubmit={(isCorrect) => session.submit(isCorrect)}
      />
    </ActivityShell>
  );
}
