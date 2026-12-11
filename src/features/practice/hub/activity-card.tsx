import Link from "next/link";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { ActivityType } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Spring } from "@/config/motion";
import { ACCENT_CLASSES } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { PracticeConfig } from "@/features/practice/constants";
import { ACTIVITY_META } from "@/features/practice/lib/activity-meta";

interface ActivityCardProps {
  type: ActivityType;
  /** Best accuracy 0..1, undefined when never played. */
  bestAccuracy?: number;
  /** false when the content for this activity is not available yet. */
  isAvailable: boolean;
  index: number;
}

const STAGGER = 0.04;

export function ActivityCard({ type, bestAccuracy, isAvailable, index }: ActivityCardProps) {
  const { t } = useTranslation([Namespace.Practice, Namespace.Activities]);
  const meta = ACTIVITY_META[type];
  const accent = ACCENT_CLASSES[meta.accent];
  const Icon = meta.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...Spring.gentle, delay: index * STAGGER }}
      whileHover={{ y: -3 }}
      className="h-full"
    >
      <Link
        href={Routes.practiceActivity(type)}
        className="block h-full rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
      >
        <Card className="h-full transition-shadow hover:shadow-lg">
          <CardContent className="flex h-full flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className={cn("grid size-12 place-items-center rounded-2xl", accent.softBg, accent.text)}>
                <Icon className="size-6" />
              </span>
              {!isAvailable ? (
                <Badge variant="outline">{t("practice:hub.noContent")}</Badge>
              ) : bestAccuracy === undefined ? (
                <Badge variant="secondary">{t("practice:hub.new")}</Badge>
              ) : (
                <Badge variant="secondary" className="tabular-nums">
                  {t("practice:hub.best", { percent: Math.round(bestAccuracy * PracticeConfig.percentBase) })}
                </Badge>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <h3 className="font-semibold">{t(`activities:types.${type}.title`)}</h3>
              <p className="text-sm text-pretty text-muted-foreground">{t(`activities:types.${type}.description`)}</p>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
