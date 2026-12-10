import { FlameIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import type { StreakInfo } from "@/lib/progress/streak";

/** Forgiving streak + weekly goal (one missed day never breaks the streak). */
export function StreakCard({ streak, className }: { streak: StreakInfo; className?: string }) {
  const { t } = useTranslation(Namespace.Progress);
  const goalDots = Array.from({ length: streak.weeklyGoal }, (_, i) => i < streak.weekDays);
  return (
    <div className={cn("bg-card flex flex-col gap-3 rounded-3xl border p-5", className)}>
      <div className="flex items-center gap-2">
        <FlameIcon className={cn("size-5", streak.current > 0 ? "text-primary" : "text-muted-foreground")} />
        <h2 className="font-semibold">{t("streak.title")}</h2>
      </div>
      <p className="text-3xl font-bold tabular-nums">{t("streak.days", { count: streak.current })}</p>
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5" aria-hidden>
          {goalDots.map((isDone, i) => (
            <span key={i} className={cn("size-2.5 rounded-full", isDone ? "bg-primary" : "bg-muted")} />
          ))}
        </div>
        <span className="text-muted-foreground text-sm">
          {t("streak.week", { done: Math.min(streak.weekDays, streak.weeklyGoal), goal: streak.weeklyGoal })}
        </span>
      </div>
      <p className="text-muted-foreground text-xs">{t("streak.grace")}</p>
    </div>
  );
}
