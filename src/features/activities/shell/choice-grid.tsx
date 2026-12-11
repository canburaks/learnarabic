import { type ReactNode, useEffect } from "react";
import { motion } from "motion/react";
import { CheckIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Shake, Spring } from "@/config/motion";
import { useIsActivityActive } from "@/features/activities/shell/activity-active-context";

export const ChoiceState = {
  Idle: "idle",
  Correct: "correct",
  Wrong: "wrong",
  Missed: "missed",
  Disabled: "disabled",
} as const;
export type ChoiceState = (typeof ChoiceState)[keyof typeof ChoiceState];

export interface Choice {
  id: string;
  content: ReactNode;
  /** Accessible label when content is visual (e.g. a glyph). */
  label?: string;
}

const STATE_CLASS: Record<ChoiceState, string> = {
  idle: "hover:border-primary/60 hover:bg-primary/5 active:scale-[0.98]",
  correct: "border-success bg-success/12 text-foreground",
  wrong: "border-destructive bg-destructive/10",
  missed: "border-success border-dashed",
  disabled: "opacity-50",
};

interface ChoiceGridProps {
  choices: Choice[];
  /** Id chosen by the learner (null while answering). */
  selectedId: string | null;
  correctId: string;
  onSelect: (id: string) => void;
  columns?: 2 | 3 | 4;
  /** Extra classes for every choice button (e.g. taller bins). */
  itemClassName?: string;
}

const COLS = { 2: "grid-cols-2", 3: "grid-cols-2 sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" } as const;

/** Multiple-choice answers with correct / wrong / missed states and keyboard numbers. */
export function ChoiceGrid({ choices, selectedId, correctId, onSelect, columns = 2, itemClassName }: ChoiceGridProps) {
  const isAnswered = selectedId !== null;

  // Number keys 1..n pick a choice (fast keyboard play).
  const isActive = useIsActivityActive();
  useEffect(() => {
    if (!isActive) return;
    if (isAnswered) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number.parseInt(e.key, 10);
      if (n >= 1 && n <= choices.length) onSelect(choices[n - 1].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive, isAnswered, choices, onSelect]);
  const stateOf = (id: string): ChoiceState => {
    if (!isAnswered) return ChoiceState.Idle;
    if (id === correctId) return id === selectedId ? ChoiceState.Correct : ChoiceState.Missed;
    if (id === selectedId) return ChoiceState.Wrong;
    return ChoiceState.Disabled;
  };
  return (
    <div className={cn("grid gap-3", COLS[columns])}>
      {choices.map((choice, i) => {
        const state = stateOf(choice.id);
        return (
          <motion.button
            key={choice.id}
            type="button"
            aria-label={choice.label}
            disabled={isAnswered}
            onClick={() => onSelect(choice.id)}
            initial={{ opacity: 0, y: 8 }}
            animate={state === ChoiceState.Wrong ? { opacity: 1, y: 0, x: Shake.x } : { opacity: 1, y: 0 }}
            transition={{ ...Spring.snappy, delay: i * 0.04, x: Shake.transition }}
            className={cn(
              "relative flex min-h-20 items-center justify-center rounded-2xl border-2 bg-card px-4 py-3 text-base font-medium transition-colors",
              "outline-none focus-visible:ring-4 focus-visible:ring-ring/50",
              STATE_CLASS[state],
              itemClassName,
            )}
          >
            <span className="absolute top-2 left-3 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
            {choice.content}
            {state === ChoiceState.Correct && <CheckIcon className="absolute top-2 right-2 size-4 text-success" />}
            {state === ChoiceState.Wrong && <XIcon className="absolute top-2 right-2 size-4 text-destructive" />}
          </motion.button>
        );
      })}
    </div>
  );
}
