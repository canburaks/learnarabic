import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRightIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Spring } from "@/config/motion";
import type { Section } from "@/types/content";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { ACCENT_CLASSES } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { useSectionProgress } from "@/features/curriculum/use-section-progress";
import { SectionPathHint } from "@/features/curriculum/section-path-hint";

export function SectionCard({ section, index }: { section: Section; index: number }) {
  const { t } = useTranslation([Namespace.Curriculum, Namespace.Common]);
  const accent = ACCENT_CLASSES[section.accent];
  const { done, total, ratio } = useSectionProgress(section);
  return (
    <motion.div whileHover={{ y: -4 }} transition={Spring.snappy} className="h-full">
      <Link
        href={Routes.section(section.id)}
        className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border bg-card p-6 shadow-xs transition-shadow outline-none hover:shadow-lg focus-visible:ring-4 focus-visible:ring-ring/50"
      >
        <div
          className={cn(
            "absolute -top-10 -right-10 size-32 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-100",
            accent.softBg,
          )}
        />
        <div className="relative flex items-start justify-between">
          <span className={cn("grid size-12 place-items-center rounded-2xl", accent.softBg, accent.text)}>
            <DynamicIcon name={section.icon} className="size-6" />
          </span>
          <span className="text-sm font-semibold text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col gap-2">
          <h3 className="flex items-center gap-1.5 text-lg font-semibold tracking-tight">
            {t(`sections.${section.id}.title`)}
            <ArrowUpRightIcon className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t(`sections.${section.id}.description`)}</p>
          <SectionPathHint section={section} isFirst={index === 0} className="mt-auto pt-1" />
        </div>
        <div className="relative flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <Badge variant="outline">{t(`common:levels.${section.level}`)}</Badge>
            <span className="text-muted-foreground tabular-nums">{t("common:progress.lessons", { done, total })}</span>
          </div>
          <Progress value={ratio * 100} className="h-1" />
        </div>
      </Link>
    </motion.div>
  );
}
