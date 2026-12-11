import { BookCheckIcon, CalendarDaysIcon, SparklesIcon, TargetIcon, type LucideIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { isLearned } from "@/lib/progress/scheduler";
import { getLessonSequence, lessonKey } from "@/lib/content/curriculum";
import { useAudience } from "@/hooks/use-audience";
import { useProgressStore } from "@/stores/progress-store";

export function ProgressStats() {
  const { t } = useTranslation(Namespace.Progress);
  const { lessons, mastery, studyDays } = useProgressStore();
  const audience = useAudience();
  // Count only lessons this audience can see (tr-only lessons stay out of the English total).
  const sequence = getLessonSequence(audience);
  const doneLessons = sequence.filter((r) => lessonKey(r.sectionId, r.lessonId) in lessons).length;
  const records = Object.values(mastery);
  const attempts = records.reduce((s, r) => s + r.attempts, 0);
  const correct = records.reduce((s, r) => s + r.correct, 0);
  const stats: Array<{ key: string; icon: LucideIcon; value: string }> = [
    { key: "lessons", icon: BookCheckIcon, value: `${doneLessons} / ${sequence.length}` },
    { key: "mastered", icon: SparklesIcon, value: String(records.filter(isLearned).length) },
    { key: "accuracy", icon: TargetIcon, value: attempts ? `${Math.round((correct / attempts) * 100)}%` : "—" },
    { key: "days", icon: CalendarDaysIcon, value: String(studyDays.length) },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map(({ key, icon: Icon, value }) => (
        <div key={key} className="flex flex-col gap-2 rounded-3xl border bg-card p-5">
          <Icon className="size-5 text-primary" />
          <span className="text-3xl font-bold tabular-nums">{value}</span>
          <span className="text-sm text-muted-foreground">{t(`stats.${key}`)}</span>
        </div>
      ))}
    </div>
  );
}
