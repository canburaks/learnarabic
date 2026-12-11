import { useTranslation } from "next-i18next/pages";
import { ActivityType, type LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import type { ActivityComponentProps } from "@/features/activities/types";
import { PositionRule } from "@/features/activities/shared/explain/position-rule";
import { generateFormIdentify } from "@/features/activities/form-identify/generate";

/**
 * REFERENCE ACTIVITY — copy this structure for new activities:
 * generate.ts (pure question builder) + component using useActivitySession + ActivityShell.
 */
export function FormIdentifyActivity({ params, activityKey, onComplete }: ActivityComponentProps<"form-identify">) {
  const { t } = useTranslation(Namespace.Common);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateFormIdentify(params.letterIds, params.rounds),
  });
  const q = session.current;

  if (!q) return <ActivitySkeleton />;
  const answer = (id: string) => session.submit(id === q.position, id);
  const isAnswering = session.phase === SessionPhase.Answering;

  return (
    <ActivityShell
      type={ActivityType.FormIdentify}
      session={session}
      feedback={
        <div className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">
            {t("forms.isPosition", {
              letter: t(`letters:${q.letter.id}.name`),
              position: t(`positions.${q.position}`),
            })}
          </span>
          <PositionRule
            letter={q.letter}
            position={q.position}
            chosen={(session.selectedAnswer as LetterPosition | null) ?? undefined}
          />
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <div className="grid min-h-48 w-full place-items-center rounded-3xl bg-muted/40 py-4">
          <LetterForm
            letter={q.letter}
            position={q.position}
            size="hero"
            isColored={!isAnswering}
            className={!isAnswering ? FORM_TEXT_CLASS[q.position] : undefined}
          />
        </div>
        <div className="w-full">
          <ChoiceGrid
            columns={q.choices.length > 2 ? 4 : 2}
            selectedId={session.selectedAnswer}
            correctId={q.position}
            onSelect={answer}
            choices={q.choices.map((p) => ({ id: p, content: t(`positions.${p}`) }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
