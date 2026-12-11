import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CheckIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Namespace } from "@/config/i18n";
import { Shake, Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { LetterForm } from "@/components/arabic/letter-form";
import { ShapedWord } from "@/components/arabic/shaped-word";
import { LetterPosition } from "@/types/content";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { WordCaption } from "@/features/activities/shared/word-caption";
import type { FindLetterQuestion } from "@/features/activities/find-letter/generate";
import { useIsActivityActive } from "@/features/activities/shell/activity-active-context";

const KEY_CHECK = "Enter";
export const WRONG_TAP_SEPARATOR = ",";

interface FindLetterQuestionViewProps {
  question: FindLetterQuestion;
  isAnswering: boolean;
  /** `wrongIndexes`: cluster ids of non-target taps, joined by `WRONG_TAP_SEPARATOR` (null when none). */
  onSubmit: (isCorrect: boolean, wrongIndexes: string | null) => void;
}

/** One word: the learner taps every occurrence of the target letter. */
export function FindLetterQuestionView({ question, isAnswering, onSubmit }: FindLetterQuestionViewProps) {
  const { t } = useTranslation(Namespace.Activities);
  const [found, setFound] = useState<ReadonlySet<number>>(new Set());
  const [wrong, setWrong] = useState<ReadonlySet<number>>(new Set());
  const [shakeIndex, setShakeIndex] = useState<number | null>(null);
  const targets = new Set(question.targetIndexes);
  const isComplete = found.size === targets.size;

  const wrongIds = wrong.size > 0 ? [...wrong].join(WRONG_TAP_SEPARATOR) : null;
  const check = () => onSubmit(wrong.size === 0 && isComplete, wrongIds);

  const tap = (index: number) => {
    if (!isAnswering || found.has(index)) return;
    if (targets.has(index)) {
      const nextFound = new Set(found).add(index);
      setFound(nextFound);
      if (nextFound.size === targets.size) onSubmit(wrong.size === 0, wrongIds);
      return;
    }
    setWrong(new Set(wrong).add(index));
    setShakeIndex(index);
  };

  const isActive = useIsActivityActive();
  useEffect(() => {
    if (!isActive) return;
    if (!isAnswering) return;
    const onKey = (e: KeyboardEvent) => e.key === KEY_CHECK && check();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4">
        <div className="grid min-h-16 min-w-16 place-items-center rounded-2xl bg-muted/60 px-3">
          <LetterForm letter={question.letter} position={LetterPosition.Isolated} size="xl" isColored={false} />
        </div>
        <span className="text-lg font-semibold">{t(`letters:${question.letter.id}.name`)}</span>
      </div>

      <PromptCard className="content-center gap-3">
        <ShapedWord
          text={question.word.ar}
          size="display"
          isColored={!isAnswering}
          clusterClassName={(cluster) => {
            const index = cluster[0].index;
            const isTarget = targets.has(index);
            if (!isAnswering) return cn("px-0.5", isTarget ? "rounded-lg bg-success/20" : "opacity-60");
            if (found.has(index)) return "bg-success/25 rounded-lg px-0.5";
            if (wrong.has(index)) return "bg-destructive/15 rounded-lg px-0.5";
            return "px-0.5 hover:bg-primary/10";
          }}
          onClusterClick={isAnswering ? (cluster) => tap(cluster[0].index) : undefined}
          wrapCluster={(cluster, node) => (
            <motion.span
              className="inline-block"
              animate={shakeIndex === cluster[0].index && wrong.has(cluster[0].index) ? { x: Shake.x } : { x: 0 }}
              transition={{ ...Spring.snappy, x: Shake.transition }}
            >
              {node}
            </motion.span>
          )}
        />
        <WordCaption word={question.word} />
      </PromptCard>

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
          {t("findLetter.found", { found: found.size, total: targets.size })}
        </span>
        {isAnswering && (
          <Button variant="outline" onClick={check}>
            <CheckIcon />
            {t("actions.check")}
            <Kbd className="hidden sm:inline-flex">{t("keys.enter")}</Kbd>
          </Button>
        )}
      </div>
    </div>
  );
}
