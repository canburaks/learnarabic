import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { ActivityShell } from "@/features/activities/shell/activity-shell";
import { ChoiceGrid } from "@/features/activities/shell/choice-grid";
import { ActivitySkeleton } from "@/features/activities/shell/activity-skeleton";
import { SessionPhase, useActivitySession } from "@/features/activities/shell/use-activity-session";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { EmptyActivity } from "@/features/activities/shared/empty-activity";
import { WordCaption } from "@/features/activities/shared/word-caption";
import type { ActivityComponentProps } from "@/features/activities/types";
import { SunMoonRule } from "@/features/activities/shared/explain/sun-moon-rule";
import { SunMoonBin, generateSunMoonSort } from "@/features/activities/sun-moon-sort/generate";

const BIN_ICON = { [SunMoonBin.Sun]: SunIcon, [SunMoonBin.Moon]: MoonIcon } as const;
const BIN_ICON_CLASS = { [SunMoonBin.Sun]: "text-gold-ink", [SunMoonBin.Moon]: "text-accent-indigo" } as const;
const BINS = [SunMoonBin.Sun, SunMoonBin.Moon] as const;

export function SunMoonSortActivity({ params, activityKey, onComplete }: ActivityComponentProps<"sun-moon-sort">) {
  const { t } = useTranslation(Namespace.Activities);
  const session = useActivitySession({
    activityKey,
    onComplete,
    generate: () => generateSunMoonSort(params.wordIds, params.rounds),
  });
  const q = session.current;
  if (!session.isReady) return <ActivitySkeleton />;
  if (!q) return <EmptyActivity />;
  const isAnswering = session.phase === SessionPhase.Answering;

  return (
    <ActivityShell
      type={ActivityType.SunMoonSort}
      session={session}
      feedback={
        <SunMoonRule
          letter={q.letter}
          answer={q.answer}
          chosen={(session.selectedAnswer as SunMoonBin | null) ?? undefined}
        />
      }
    >
      <div className="flex flex-col items-center gap-8">
        <PromptCard>
          <div className="flex flex-col items-center gap-2">
            {/* While answering, show the bare spelling: the shadda, the
                transliteration (e.g. "en-nûr") and audio would all reveal the answer. */}
            <div className="flex items-center gap-2">
              <ArabicText text={isAnswering ? q.word.ar : q.word.voweled} size="display" respectHarakatSetting />
              {!isAnswering && <SpeakButton text={q.word.voweled} />}
            </div>
            {!isAnswering && <WordCaption word={q.word} />}
          </div>
        </PromptCard>
        <div className="w-full">
          <ChoiceGrid
            columns={2}
            itemClassName="min-h-32 flex-col gap-2"
            selectedId={session.selectedAnswer}
            correctId={q.answer}
            onSelect={(id) => session.submit(id === q.answer, id)}
            choices={BINS.map((bin) => {
              const Icon = BIN_ICON[bin];
              return {
                id: bin,
                label: t(`sunMoon.${bin}`),
                content: (
                  <>
                    <Icon className={`size-8 ${BIN_ICON_CLASS[bin]}`} />
                    <span className="text-lg font-semibold">{t(`sunMoon.${bin}`)}</span>
                    <span className="text-xs text-muted-foreground">{t(`sunMoon.${bin}Hint`)}</span>
                  </>
                ),
              };
            })}
          />
        </div>
      </div>
    </ActivityShell>
  );
}
