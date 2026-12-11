import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, EraserIcon, Undo2Icon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ShapedWord } from "@/components/arabic/shaped-word";
import { PromptCard } from "@/features/activities/shared/prompt-card";
import { WordCaption } from "@/features/activities/shared/word-caption";
import type { WordBuilderQuestion } from "@/features/activities/word-builder/generate";
import { useIsActivityActive } from "@/features/activities/shell/activity-active-context";

const KEY_CHECK = "Enter";
const KEY_UNDO = "Backspace";
export const PICKED_SEPARATOR = ",";

interface Props {
  question: WordBuilderQuestion;
  isAnswering: boolean;
  /** `pickedLetterIds`: the picked letters in order, joined by `PICKED_SEPARATOR`. */
  onSubmit: (isCorrect: boolean, pickedLetterIds: string) => void;
}

/** Tap isolated letters in order; the word joins live above the tiles. */
export function WordBuilderQuestionView({ question, isAnswering, onSubmit }: Props) {
  const { t } = useTranslation(Namespace.Activities);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const byId = new Map(question.tiles.map((tile) => [tile.id, tile]));
  const picked = pickedIds.map((id) => byId.get(id)!);
  const built = picked.map((tile) => tile.char).join("");
  const isCorrectNow =
    picked.length === question.target.length && picked.every((tile, i) => tile.letterId === question.target[i]);

  const pick = (id: string) => isAnswering && setPickedIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
  const undo = () => isAnswering && setPickedIds((ids) => ids.slice(0, -1));
  const clear = () => isAnswering && setPickedIds([]);
  const check = () =>
    isAnswering &&
    picked.length > 0 &&
    onSubmit(isCorrectNow, picked.map((tile) => tile.letterId).join(PICKED_SEPARATOR));

  const isActive = useIsActivityActive();
  useEffect(() => {
    if (!isActive) return;
    if (!isAnswering) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === KEY_CHECK) check();
      if (e.key === KEY_UNDO) undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {t("wordBuilder.meaningLabel")}
        </span>
        <WordCaption word={question.word} />
      </div>

      <PromptCard className="min-h-40">
        <AnimatePresence mode="popLayout" initial={false}>
          {isAnswering ? (
            picked.length > 0 ? (
              <motion.div key="built" layout transition={Spring.gentle}>
                <ShapedWord text={built} size="display" isColored={false} />
              </motion.div>
            ) : (
              <motion.span
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-muted-foreground"
              >
                {t("wordBuilder.emptyHint")}
              </motion.span>
            )
          ) : (
            <motion.div
              key="answer"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={Spring.bouncy}
            >
              <ShapedWord text={question.word.ar} size="display" isColored />
            </motion.div>
          )}
        </AnimatePresence>
      </PromptCard>

      <div className="flex flex-wrap justify-center gap-3" dir="rtl">
        {question.tiles.map((tile, i) => {
          const isUsed = pickedIds.includes(tile.id);
          return (
            <motion.button
              key={tile.id}
              type="button"
              disabled={isUsed || !isAnswering}
              onClick={() => pick(tile.id)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: isUsed ? 0.25 : 1, y: 0, scale: isUsed ? 0.92 : 1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ ...Spring.snappy, delay: i * 0.03 }}
              className={cn(
                "grid min-h-16 min-w-16 place-items-center rounded-2xl border-2 bg-card px-2 text-center outline-none",
                "hover:border-primary/60 hover:bg-primary/5 focus-visible:ring-4 focus-visible:ring-ring/50",
              )}
            >
              <ArabicText text={tile.char} size="lg" />
            </motion.button>
          );
        })}
      </div>

      {isAnswering && (
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="ghost" onClick={undo} disabled={picked.length === 0}>
            <Undo2Icon />
            {t("actions.undo")}
          </Button>
          <Button variant="ghost" onClick={clear} disabled={picked.length === 0}>
            <EraserIcon />
            {t("actions.clear")}
          </Button>
          <Button onClick={check} disabled={picked.length === 0}>
            <CheckIcon />
            {t("actions.check")}
            <Kbd className="hidden sm:inline-flex">{t("keys.enter")}</Kbd>
          </Button>
        </div>
      )}
    </div>
  );
}
