import Link from "next/link";
import { CheckCircle2Icon, CircleIcon, ClockIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace, sectionNamespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import type { Section } from "@/types/content";
import { lessonKey } from "@/lib/content/curriculum";
import { useProgressStore } from "@/stores/progress-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

export function LessonList({ section }: { section: Section }) {
  const ns = sectionNamespace(section.id);
  const { t } = useTranslation([ns, Namespace.Lesson, Namespace.Common]);
  const isHydrated = useHydrated();
  const lessons = useProgressStore((s) => s.lessons);

  if (section.lessons.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
        {t("common:status.comingSoon")}
      </p>
    );
  }

  return (
    <ol className="flex flex-col gap-3">
      {section.lessons.map((lesson, i) => {
        const isDone = isHydrated && Boolean(lessons[lessonKey(section.id, lesson.id)]);
        return (
          <li key={lesson.id}>
            <Link
              href={Routes.lesson(section.id, lesson.id)}
              className="group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 sm:p-5"
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border text-sm font-semibold tabular-nums",
                  isDone && "border-success bg-success/10 text-success",
                )}
              >
                {isDone ? <CheckCircle2Icon className="size-5" /> : i + 1}
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="font-medium group-hover:underline">{t(`${ns}:lessons.${lesson.id}.title`)}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground">
                  {t(`${ns}:lessons.${lesson.id}.summary`)}
                </span>
              </span>
              <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                <ClockIcon className="size-3.5" />
                {t("lesson:minutes", { count: lesson.minutes })}
              </span>
              {!isDone && <CircleIcon className="size-4 shrink-0 text-muted-foreground/40" />}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
