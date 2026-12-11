import { BookOpenIcon, HashIcon, MessagesSquareIcon, ShapesIcon, SignpostIcon, type LucideIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Progress } from "@/components/ui/progress";
import { Namespace } from "@/config/i18n";
import { MilestoneId, type MilestoneProgress } from "@/lib/progress/review-queue";
import { cn } from "@/lib/utils";

const ICONS: Record<MilestoneId, LucideIcon> = {
  [MilestoneId.Letters]: ShapesIcon,
  [MilestoneId.Vowels]: BookOpenIcon,
  [MilestoneId.Numbers]: HashIcon,
  [MilestoneId.Signs]: SignpostIcon,
  [MilestoneId.Phrases]: MessagesSquareIcon,
};

const PERCENT = 100;

/** Can-do milestones, reached only through *learned* items (docs/LEARNING-STRATEGY.md §3). */
export function MilestoneList({ milestones, className }: { milestones: MilestoneProgress[]; className?: string }) {
  const { t } = useTranslation(Namespace.Progress);
  return (
    <section className={cn("flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold">{t("milestones.title")}</h2>
        <p className="text-sm text-muted-foreground">{t("milestones.description")}</p>
      </div>
      <ul className="flex flex-col gap-4">
        {milestones.map(({ id, learned, total }) => {
          const Icon = ICONS[id];
          const isReached = total > 0 && learned >= total;
          return (
            <li key={id} className="flex items-start gap-3">
              <Icon className={cn("mt-0.5 size-5 shrink-0", isReached ? "text-success" : "text-primary")} />
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium">{t(`milestones.items.${id}`)}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {t("milestones.count", { learned, total })}
                  </span>
                </div>
                <Progress value={total > 0 ? (learned / total) * PERCENT : 0} className="h-1.5" />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-muted-foreground">{t("milestones.note")}</p>
    </section>
  );
}
