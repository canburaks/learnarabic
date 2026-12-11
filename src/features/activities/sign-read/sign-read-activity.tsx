import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { wordNamespace } from "@/lib/content/words";
import { ArabicText } from "@/components/arabic/arabic-text";
import { useSettingsStore } from "@/stores/settings-store";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { columnsFor } from "@/features/activities/shared/difficulty";
import type { ActivityComponentProps } from "@/features/activities/types";
import { generateSignRead } from "@/features/activities/sign-read/generate";

export function SignReadActivity({ params, activityKey, onComplete }: ActivityComponentProps<"sign-read">) {
  const { t } = useTranslation(Namespace.Activities);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateSignRead(params.wordIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;

  const { word } = q;
  const ns = wordNamespace(word.collection);
  const meaningOf = (w: typeof word) => t(`${wordNamespace(w.collection)}:${w.id}.meaning`);
  const chosen =
    session.selectedAnswer && session.selectedAnswer !== word.id
      ? q.choices.find((c) => c.id === session.selectedAnswer)
      : undefined;

  return (
    <ActivityShell
      type={ActivityType.SignRead}
      session={session}
      feedback={
        <div className="flex flex-col gap-1 text-sm">
          <span className="flex flex-wrap items-center gap-x-3">
            <ArabicText text={word.voweled} size="lg" />
            <span className="font-semibold">{meaningOf(word)}</span>
            {shouldShowTransliteration && (
              <span className="text-muted-foreground italic">{t(`${ns}:${word.id}.translit`)}</span>
            )}
          </span>
          {word.signEn && <span className="text-muted-foreground">{t("signRead.onSign", { text: word.signEn })}</span>}
          {chosen && (
            <span className="text-muted-foreground">{t("signRead.youPicked", { meaning: meaningOf(chosen) })}</span>
          )}
          <span className="text-muted-foreground">{t("signRead.voweledNote")}</span>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t("signRead.ask")}>
          <div className="flex min-w-64 items-center justify-center rounded-2xl border-4 border-border/40 bg-foreground px-10 py-6 text-background shadow-md">
            <ArabicText text={word.ar} size="hero" />
          </div>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={columnsFor(q.choices.length)}
            selectedId={session.selectedAnswer}
            correctId={word.id}
            onSelect={(id) => session.submit(id === word.id, id)}
            choices={q.choices.map((c) => ({ id: c.id, content: meaningOf(c), label: meaningOf(c) }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
