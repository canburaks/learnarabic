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
import { SHADDA } from "@/features/activities/shared/constants";
import type { ActivityComponentProps } from "@/features/activities/types";
import { SunMoonBin, generateSunMoonSort } from "@/features/activities/sun-moon-sort/generate";

const BIN_ICON = { [SunMoonBin.Sun]: SunIcon, [SunMoonBin.Moon]: MoonIcon } as const;
const BIN_ICON_CLASS = { [SunMoonBin.Sun]: "text-gold", [SunMoonBin.Moon]: "text-accent-indigo" } as const;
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
  const letterName = t(`letters:${q.letter.id}.name`);
  const isAnswering = session.phase === SessionPhase.Answering;

  return (
    <ActivityShell
      type={ActivityType.SunMoonSort}
      session={session}
      feedback={
        <div className="text-muted-foreground flex flex-col gap-1 text-sm">
          <span className="flex flex-wrap items-center gap-2">
            <ArabicText text={q.letter.char} size="base" />
            <span>{t(q.answer === SunMoonBin.Sun ? "sunMoon.isSun" : "sunMoon.isMoon", { letter: letterName })}</span>
          </span>
          {q.answer === SunMoonBin.Sun ? (
            <span className="flex flex-wrap items-center gap-2">
              <ArabicText text={q.letter.char + SHADDA} size="base" />
              <span>{t("sunMoon.explainSun", { letter: letterName })}</span>
            </span>
          ) : (
            <span>{t("sunMoon.explainMoon")}</span>
          )}
        </div>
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
                    <span className="text-muted-foreground text-xs">{t(`sunMoon.${bin}Hint`)}</span>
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
