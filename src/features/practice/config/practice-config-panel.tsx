import { useMemo } from "react";
import { PlayIcon } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { ActivityType, type Difficulty, ItemKind } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { getCoreLetters } from "@/lib/content/letters";
import { useSettingsStore } from "@/stores/settings-store";
import { DIFFICULTY_OPTIONS, PracticeConfig } from "@/features/practice/constants";
import { ACTIVITY_META, PracticeNeed } from "@/features/practice/lib/activity-meta";
import type { PracticeSelection } from "@/features/practice/lib/build-spec";
import { wordsContainingLetter } from "@/features/practice/lib/content-sets";
import { ChoiceToggle } from "@/features/practice/config/choice-toggle";
import { ConfigSection } from "@/features/practice/config/config-section";
import { LetterSetPicker } from "@/features/practice/config/letter-set-picker";
import { SingleLetterPicker } from "@/features/practice/config/single-letter-picker";

/** Sound contrasts have their own activity (minimal-pair); listen-pick does not offer them. */
const LISTEN_KINDS = Object.values(ItemKind).filter((kind) => kind !== ItemKind.Contrast);

interface PracticeConfigPanelProps {
  type: ActivityType;
  selection: PracticeSelection;
  onChange: (selection: PracticeSelection) => void;
  /** false when the current selection yields no questions. */
  isStartable: boolean;
  onStart: () => void;
}

export function PracticeConfigPanel({ type, selection, onChange, isStartable, onStart }: PracticeConfigPanelProps) {
  const { t } = useTranslation(Namespace.Practice);
  const meta = ACTIVITY_META[type];
  const settingsDifficulty = useSettingsStore((s) => s.difficulty);
  const patch = (partial: Partial<PracticeSelection>) => onChange({ ...selection, ...partial });
  const lettersWithoutWords = useMemo(
    () =>
      new Set(
        getCoreLetters()
          .filter((l) => wordsContainingLetter(l.id).length === 0)
          .map((l) => l.id),
      ),
    [],
  );
  const needsLetterSet =
    meta.need === PracticeNeed.Letters ||
    (meta.need === PracticeNeed.ItemKind &&
      (selection.itemKind === ItemKind.Letter || selection.itemKind === ItemKind.Word));

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring.gentle}>
      <Card>
        <CardContent className="flex flex-col gap-8">
          {meta.need === PracticeNeed.ItemKind && (
            <ConfigSection title={t("config.kind.title")}>
              <ChoiceToggle
                ariaLabel={t("config.kind.title")}
                value={selection.itemKind}
                onChange={(itemKind) => patch({ itemKind })}
                options={LISTEN_KINDS.map((kind) => ({ value: kind, label: t(`config.kind.options.${kind}`) }))}
              />
            </ConfigSection>
          )}

          {needsLetterSet && (
            <ConfigSection title={t("config.letters.title")} description={t("config.letters.description")}>
              <LetterSetPicker letterIds={selection.letterIds} onChange={(letterIds) => patch({ letterIds })} />
            </ConfigSection>
          )}

          {meta.need === PracticeNeed.SingleLetter && (
            <ConfigSection title={t("config.letter.title")} description={t("config.letter.description")}>
              <SingleLetterPicker
                letterId={selection.singleLetterId}
                onChange={(singleLetterId) => patch({ singleLetterId })}
                disabledIds={type === ActivityType.FindLetter ? lettersWithoutWords : undefined}
              />
            </ConfigSection>
          )}

          {meta.hasRounds && (
            <ConfigSection title={t("config.rounds.title")}>
              <ChoiceToggle
                ariaLabel={t("config.rounds.title")}
                value={String(selection.rounds)}
                onChange={(rounds) => patch({ rounds: Number(rounds) })}
                options={PracticeConfig.roundOptions.map((n) => ({ value: String(n), label: String(n) }))}
              />
            </ConfigSection>
          )}

          {meta.hasDifficulty && (
            <ConfigSection title={t("config.difficulty.title")} description={t("config.difficulty.description")}>
              <ChoiceToggle<Difficulty>
                ariaLabel={t("config.difficulty.title")}
                value={selection.difficulty ?? settingsDifficulty}
                onChange={(difficulty) => patch({ difficulty })}
                options={DIFFICULTY_OPTIONS.map((d) => ({ value: d, label: t(`config.difficulty.options.${d}`) }))}
              />
            </ConfigSection>
          )}

          {!isStartable && (
            <p role="status" className="rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
              {t("config.empty")}
            </p>
          )}

          <Button size="lg" className="self-start" disabled={!isStartable} onClick={onStart}>
            <PlayIcon />
            {t("config.start")}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
