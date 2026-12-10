import type { ReactNode } from "react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";

interface CellProps {
  label: string;
  isCorrect: boolean;
  children: ReactNode;
}

function Cell({ label, isCorrect, children }: CellProps) {
  return (
    <div
      className={cn(
        "bg-card flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl border-2 px-3 py-2 text-center",
        isCorrect ? "border-success/50" : "border-destructive/40",
      )}
    >
      <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">{label}</span>
      {children}
    </div>
  );
}

interface ChosenVsCorrectProps {
  chosen: ReactNode;
  correct: ReactNode;
  /** Replaces the "Correct" caption (e.g. "You heard"). */
  correctLabel?: string;
  className?: string;
}

/** What the learner picked next to what was right, side by side. */
export function ChosenVsCorrect({ chosen, correct, correctLabel, className }: ChosenVsCorrectProps) {
  const { t } = useTranslation(Namespace.Feedback);
  return (
    <div className={cn("text-foreground flex w-full max-w-md items-stretch gap-3", className)}>
      <Cell label={t("vs.chosen")} isCorrect={false}>
        {chosen}
      </Cell>
      <Cell label={correctLabel ?? t("vs.correct")} isCorrect>
        {correct}
      </Cell>
    </div>
  );
}
