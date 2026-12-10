import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { useSettingsStore } from "@/stores/settings-store";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { useActivitySession } from "@/features/activities/shell/use-activity-session";
import { RegisterBadge } from "@/features/activities/shared/register-badge";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import type { ActivityComponentProps } from "@/features/activities/types";
import { PhraseMatchMode, generatePhraseMatch } from "@/features/activities/phrase-match/generate";

export function PhraseMatchActivity({ params, activityKey, onComplete }: ActivityComponentProps<"phrase-match">) {
  const { t } = useTranslation(Namespace.Activities);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generatePhraseMatch(params.phraseIds, params.rounds, params.difficulty),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isReply = q.mode === PhraseMatchMode.Reply;

  return (
    <ActivityShell
      type={ActivityType.PhraseMatch}
      session={session}
      feedback={
        <div className="text-muted-foreground flex flex-col gap-1 text-sm">
          <span className="flex flex-wrap items-center gap-2">
            <ArabicText text={q.answer.voweled} size="sm" respectHarakatSetting />
            <RegisterBadge register={q.answer.register} />
          </span>
          <span>{t(`phrases:${q.answer.id}.meaning`)}</span>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard label={t(isReply ? "phraseMatch.askReply" : "phraseMatch.askMeaning")}>
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2">
              <ArabicText text={q.phrase.voweled} size="lg" respectHarakatSetting />
              <SpeakButton text={q.phrase.voweled} />
            </div>
            {shouldShowTransliteration && (
              <span className="text-muted-foreground text-sm italic">{t(`phrases:${q.phrase.id}.translit`)}</span>
            )}
            {isReply && <span className="text-sm">{t(`phrases:${q.phrase.id}.meaning`)}</span>}
            <RegisterBadge register={q.phrase.register} />
          </div>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={2}
            itemClassName="min-h-24"
            selectedId={session.selectedAnswer}
            correctId={q.answer.id}
            onSelect={(id) => session.submit(id === q.answer.id, id)}
            choices={q.choices.map((c) => ({
              id: c.id,
              label: isReply ? c.voweled : t(`phrases:${c.id}.meaning`),
              content: isReply ? (
                <ArabicText text={c.voweled} size="base" respectHarakatSetting />
              ) : (
                <span className="text-center">{t(`phrases:${c.id}.meaning`)}</span>
              ),
            }))}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
