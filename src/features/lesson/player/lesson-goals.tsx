import { TargetIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { MixedText } from "@/components/arabic/mixed-text";

/** "In this lesson you will…" card shown on the first step. */
export function LessonGoals({ goals }: { goals: string[] }) {
  const { t } = useTranslation(Namespace.Lesson);
  if (goals.length === 0) return null;
  return (
    <section className="bg-primary/5 border-primary/20 flex flex-col gap-3 rounded-3xl border p-5 sm:p-6">
      <h2 className="text-primary flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
        <TargetIcon className="size-4" />
        {t("player.goalsTitle")}
      </h2>
      <ul className="flex flex-col gap-2">
        {goals.map((goal) => (
          <li key={goal} className="flex gap-3 text-base leading-relaxed">
            <span className="bg-primary mt-2.5 size-1.5 shrink-0 rounded-full" />
            <MixedText text={goal} />
          </li>
        ))}
      </ul>
    </section>
  );
}
