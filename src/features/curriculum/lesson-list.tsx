import Link from "next/link";
import { CheckCircle2Icon, ChevronRightIcon, ClockIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace, sectionNamespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import type { Section } from "@/types/content";
import { lessonKey } from "@/lib/content/curriculum";
import { useProgressStore } from "@/stores/progress-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function LessonList({ section }: { section: Section }) {
  const ns = sectionNamespace(section.id);
  const { t } = useTranslation([ns, Namespace.Lesson, Namespace.Common]);
  const isHydrated = useHydrated();
  const lessons = useProgressStore((s) => s.lessons);

  // The first unfinished lesson is the natural next step; only known after hydration.
  const nextIndex = isHydrated ? section.lessons.findIndex((l) => !lessons[lessonKey(section.id, l.id)]) : -1;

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
        const isNext = i === nextIndex;
        return (
          <li key={lesson.id}>
            <Link
              href={Routes.lesson(section.id, lesson.id)}
              aria-current={isNext ? "step" : undefined}
              className={cn(
                "group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors outline-none hover:border-primary/40 focus-visible:ring-4 focus-visible:ring-ring/50 sm:p-5",
                isNext && "border-primary/50 shadow-sm ring-1 ring-primary/20",
              )}
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border text-sm font-semibold tabular-nums",
                  isDone && "border-success bg-success/10 text-success",
                  isNext && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {isDone ? <CheckCircle2Icon className="size-5" /> : i + 1}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                {/* Inline with the title, so marking the next lesson after hydration does not shift the list. */}
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium group-hover:underline">{t(`${ns}:lessons.${lesson.id}.title`)}</span>
                  {isNext && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {t("common:status.upNext")}
                    </Badge>
                  )}
                </span>
                <span className="line-clamp-2 text-sm text-muted-foreground">
                  {t(`${ns}:lessons.${lesson.id}.summary`)}
                </span>
              </span>
              <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                <ClockIcon className="size-3.5" />
                {t("lesson:minutes", { count: lesson.minutes })}
              </span>
              <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
