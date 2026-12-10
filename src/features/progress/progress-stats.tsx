import { BookCheckIcon, CalendarDaysIcon, SparklesIcon, TargetIcon, type LucideIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { LearningConfig } from "@/config/learning";
import { getLessonSequence } from "@/lib/content/curriculum";
import { useProgressStore } from "@/stores/progress-store";

export function ProgressStats() {
  const { t } = useTranslation(Namespace.Progress);
  const { lessons, mastery, studyDays } = useProgressStore();
  const records = Object.values(mastery);
  const attempts = records.reduce((s, r) => s + r.attempts, 0);
  const correct = records.reduce((s, r) => s + r.correct, 0);
  const stats: Array<{ key: string; icon: LucideIcon; value: string }> = [
    { key: "lessons", icon: BookCheckIcon, value: `${Object.keys(lessons).length} / ${getLessonSequence().length}` },
    { key: "mastered", icon: SparklesIcon, value: String(records.filter((r) => r.box >= LearningConfig.masteredBox).length) },
    { key: "accuracy", icon: TargetIcon, value: attempts ? `${Math.round((correct / attempts) * 100)}%` : "—" },
    { key: "days", icon: CalendarDaysIcon, value: String(studyDays.length) },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map(({ key, icon: Icon, value }) => (
        <div key={key} className="bg-card flex flex-col gap-2 rounded-3xl border p-5">
          <Icon className="text-primary size-5" />
          <span className="text-3xl font-bold tabular-nums">{value}</span>
          <span className="text-muted-foreground text-sm">{t(`stats.${key}`)}</span>
        </div>
      ))}
    </div>
  );
}
