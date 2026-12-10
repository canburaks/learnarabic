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
import type { NumberItem } from "@/types/content";
import { NumberMatchMode, generateNumberMatch } from "@/features/activities/number-match/generate";

type Face = "digits" | "value" | "word";
const PROMPT_FACE: Record<NumberMatchMode, Face> = {
  [NumberMatchMode.DigitsToValue]: "digits",
  [NumberMatchMode.DigitsToWord]: "digits",
  [NumberMatchMode.WordToDigits]: "word",
  [NumberMatchMode.ValueToDigits]: "value",
};
const ANSWER_FACE: Record<NumberMatchMode, Face> = {
  [NumberMatchMode.DigitsToValue]: "value",
  [NumberMatchMode.DigitsToWord]: "word",
  [NumberMatchMode.WordToDigits]: "digits",
  [NumberMatchMode.ValueToDigits]: "digits",
};

function NumberFace({ item, face, isPrompt }: { item: NumberItem; face: Face; isPrompt: boolean }) {
  if (face === "value") {
    return <span className={isPrompt ? "text-7xl font-bold tabular-nums" : "text-2xl font-semibold tabular-nums"}>{item.value}</span>;
  }
  if (face === "digits") return <ArabicText text={item.digits} size={isPrompt ? "hero" : "xl"} />;
  return <ArabicText text={item.word} size={isPrompt ? "display" : "lg"} respectHarakatSetting />;
}

const faceLabel = (item: NumberItem, face: Face) => (face === "value" ? String(item.value) : face === "digits" ? item.digits : item.word);

export function NumberMatchActivity({ params, activityKey, onComplete }: ActivityComponentProps<"number-match">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateNumberMatch(params.numberIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const promptFace = PROMPT_FACE[q.mode];
  const answerFace = ANSWER_FACE[q.mode];

  return (
    <ActivityShell
      type={ActivityType.NumberMatch}
      session={session}
      feedback={
        <span className="text-muted-foreground flex flex-wrap items-center gap-x-2 text-sm">
          <ArabicText text={q.target.digits} size="base" />
          <span>=</span>
          <span className="text-foreground font-semibold tabular-nums">{q.target.value}</span>
          {q.target.word && (
            <>
              <span>=</span>
              <ArabicText text={q.target.word} size="base" respectHarakatSetting />
            </>
          )}
        </span>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t(`numberMatch.ask.${q.mode}`)}>
          <div className="flex items-center gap-2">
            <NumberFace item={q.target} face={promptFace} isPrompt />
            {promptFace === "word" && <SpeakButton text={q.target.word} />}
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
              label: faceLabel(c, answerFace),
              content: <NumberFace item={c} face={answerFace} isPrompt={false} />,
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
