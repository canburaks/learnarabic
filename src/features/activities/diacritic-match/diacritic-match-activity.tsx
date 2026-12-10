import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { DiacriticRule } from "@/features/activities/shared/explain/diacritic-rule";
import { DiacriticDirection, generateDiacriticMatch } from "@/features/activities/diacritic-match/generate";

export function DiacriticMatchActivity({ params, activityKey, onComplete }: ActivityComponentProps<"diacritic-match">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateDiacriticMatch(params.diacriticIds, params.letterIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isSoundQuestion = q.direction === DiacriticDirection.SoundFromSyllable;

  return (
    <ActivityShell
      type={ActivityType.DiacriticMatch}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="text-muted-foreground flex flex-wrap items-center gap-x-2 text-sm">
            <ArabicText text={q.target.text} size="base" />
            <span>=</span>
            <span className="text-foreground font-semibold">{q.target.sound}</span>
            <span>({t(`diacritics:${q.target.diacritic.id}.name`)})</span>
          </span>
          <DiacriticRule target={q.target} chosen={q.choices.find((c) => c.id === session.selectedAnswer)} />
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t(isSoundQuestion ? "diacriticMatch.askSound" : "diacriticMatch.askSyllable")}>
          {isSoundQuestion ? (
            <div className="flex items-center gap-2">
              <ArabicText text={q.target.text} size="hero" />
              <SpeakButton text={q.target.text} />
            </div>
          ) : (
            <span className="text-5xl font-bold tracking-tight">{q.target.sound}</span>
          )}
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={columnsFor(q.choices.length)}
            selectedId={session.selectedAnswer}
            correctId={q.target.id}
            onSelect={(id) => session.submit(id === q.target.id, id)}
            choices={q.choices.map((c) => ({
              id: c.id,
              label: isSoundQuestion ? c.sound : c.text,
              content: isSoundQuestion ? (
                <span className="text-xl font-semibold">{c.sound}</span>
              ) : (
                <ArabicText text={c.text} size="xl" />
              ),
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
