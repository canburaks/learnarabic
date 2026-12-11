import { useTranslation } from "next-i18next/pages";
import { ActivityType, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { LetterForm } from "@/components/arabic/letter-form";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { generateReverseLoan } from "@/features/activities/reverse-loan/generate";

export function ReverseLoanActivity({ params, activityKey, onComplete }: ActivityComponentProps<"reverse-loan">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateReverseLoan(params.loanIds, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;

  const { loan, letter } = q;
  const [start, end] = loan.highlight;
  const sound = t(`reverseLoan.sounds.${loan.sound}`, { defaultValue: loan.sound });
  const articulation = t(`letters:${letter.id}.articulation`, { defaultValue: "" });
  const chosen =
    session.selectedAnswer && session.selectedAnswer !== letter.id
      ? q.choices.find((c) => c.id === session.selectedAnswer)
      : undefined;
  const nameOf = (id: string) => t(`letters:${id}.name`);

  return (
    <ActivityShell
      type={ActivityType.ReverseLoan}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <ArabicText text={loan.voweled} size="lg" />
            <span className="flex items-center gap-1 text-sm font-semibold">
              <LetterForm letter={letter} position={LetterPosition.Isolated} size="lg" />
              {nameOf(letter.id)}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">
            {t("reverseLoan.source", { word: loan.word, letter: nameOf(letter.id) })}
          </span>
          {articulation && <span className="text-sm text-muted-foreground">{articulation}</span>}
          {chosen && (
            <span className="text-sm text-muted-foreground">
              {t("reverseLoan.merged", { chosen: nameOf(chosen.id), correct: nameOf(letter.id), sound })}
            </span>
          )}
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t("reverseLoan.ask", { sound })}>
          <span className="text-5xl font-bold tracking-tight">
            {loan.word.slice(0, start)}
            <mark className="rounded-md bg-primary/15 px-1 text-primary">{loan.word.slice(start, end)}</mark>
            {loan.word.slice(end)}
          </span>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={columnsFor(q.choices.length)}
            selectedId={session.selectedAnswer}
            correctId={letter.id}
            onSelect={(id) => session.submit(id === letter.id, id)}
            choices={q.choices.map((c) => ({
              id: c.id,
              label: nameOf(c.id),
              content: (
                <div className="flex flex-col items-center gap-1">
                  <LetterForm letter={c} position={LetterPosition.Isolated} size="xl" isColored={false} />
                  <span className="text-xs text-muted-foreground">{nameOf(c.id)}</span>
                </div>
              ),
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
