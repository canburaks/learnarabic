import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightIcon, GridIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Duration, Ease } from "@/config/motion";
import { FormsShowcase } from "@/features/home/forms-showcase";
import { FormLegend } from "@/features/home/form-legend";
import type { Section } from "@/types/content";
import { useNextLesson } from "@/features/curriculum/use-next-lesson";
import { useReviewQueue } from "@/features/review/use-review-queue";

export function HomeHero({ sections }: { sections: Section[] }) {
  const { t } = useTranslation([Namespace.Home, Namespace.Curriculum]);
  const next = useNextLesson(sections);
  const queue = useReviewQueue();
  const hasStarted = queue.isReady && queue.stats.seen > 0;
  const lessonHref = next ? Routes.lesson(next.sectionId, next.lessonId) : Routes.learn();
  const primaryHref = hasStarted ? Routes.today() : lessonHref;
  const primaryLabel = hasStarted ? t("hero.ctaToday") : next?.hasStarted ? t("hero.ctaContinue") : t("hero.ctaStart");
  return (
    <section className="relative overflow-hidden border-b">
      <div className="bg-pattern-mashrabiya absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: Duration.slow, ease: Ease.standard }}
          className="flex flex-col gap-6"
        >
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">{t("hero.eyebrow")}</span>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{t("hero.title")}</h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">{t("hero.subtitle")}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild className="h-11 px-5">
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-11 px-5">
              <Link href={Routes.alphabet()}>
                <GridIcon />
                {t("hero.ctaSecondary")}
              </Link>
            </Button>
          </div>
          {hasStarted && queue.stats.due > 0 ? (
            <p className="-mt-3 text-sm text-muted-foreground">{t("hero.todayHint", { count: queue.stats.due })}</p>
          ) : (
            next?.hasStarted && (
              <p className="-mt-3 text-sm text-muted-foreground">
                {t("hero.continueHint", {
                  section: t(`curriculum:sections.${next.sectionId}.title`),
                  number: next.number,
                })}
              </p>
            )
          )}
          <FormLegend />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: Duration.slow, ease: Ease.emphasized, delay: 0.1 }}
          className="flex justify-center lg:justify-end"
        >
          <FormsShowcase />
        </motion.div>
      </div>
    </section>
  );
}
