import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { type LessonStep, StepKind } from "@/features/lesson/player/build-steps";

interface StepProgressProps {
  steps: LessonStep[];
  current: number;
  /** Step ids of finished activities (shown as done). */
  doneStepIds: ReadonlySet<string>;
  stepLabel: (step: LessonStep) => string;
  onSelect: (index: number) => void;
}

/** Segmented progress bar; every segment jumps to its step (nothing is locked). */
export function StepProgress({ steps, current, doneStepIds, stepLabel, onSelect }: StepProgressProps) {
  const { t } = useTranslation(Namespace.Lesson);
  return (
    <nav aria-label={t("player.outline")} className="flex flex-col gap-2">
      <p className="flex min-w-0 items-baseline gap-1.5 text-xs font-medium text-muted-foreground">
        <span className="shrink-0 tabular-nums">{t("player.step", { current: current + 1, total: steps.length })}</span>
        <span aria-hidden="true">·</span>
        <span className="truncate text-foreground/80">{stepLabel(steps[current])}</span>
      </p>
      <ol className="flex gap-1">
        {steps.map((step, i) => {
          const isCurrent = i === current;
          const isPast = i < current || doneStepIds.has(step.id);
          return (
            <li key={step.id} className="flex-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-label={stepLabel(step)}
                    aria-current={isCurrent ? "step" : undefined}
                    className="group flex h-8 w-full cursor-pointer items-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-ring/50 sm:h-6"
                  >
                    <span
                      className={cn(
                        "h-1.5 w-full rounded-full transition-colors",
                        isCurrent
                          ? "bg-primary"
                          : isPast
                            ? "bg-primary/40"
                            : "bg-muted group-hover:bg-muted-foreground/30",
                        step.kind === StepKind.Practice && !isCurrent && !isPast && "bg-gold/40",
                      )}
                    />
                  </button>
                </TooltipTrigger>
                <TooltipContent>{stepLabel(step)}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
