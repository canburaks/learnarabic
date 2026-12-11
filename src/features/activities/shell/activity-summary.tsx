import { motion } from "motion/react";
import { RotateCcwIcon, TrophyIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";
import { LearningConfig } from "@/config/learning";

const PERFECT = 1;

export function ActivitySummary({
  correct,
  total,
  onRestart,
}: {
  correct: number;
  total: number;
  onRestart: () => void;
}) {
  const { t } = useTranslation(Namespace.Activities);
  const accuracy = total > 0 ? correct / total : 0;
  const tier = accuracy >= PERFECT ? "perfect" : accuracy >= LearningConfig.lessonPassAccuracy ? "good" : "retry";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={Spring.gentle}
      className="flex flex-col items-center gap-4 py-6 text-center"
    >
      <motion.div
        initial={{ rotate: -20, scale: 0.6 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={Spring.bouncy}
        className="grid size-16 place-items-center rounded-full bg-gold/20 text-gold-ink"
      >
        <TrophyIcon className="size-8" />
      </motion.div>
      <div className="text-4xl font-bold tabular-nums">{t("summary.score", { correct, total })}</div>
      <p className="max-w-sm text-muted-foreground">{t(`summary.${tier}`)}</p>
      <Button variant="outline" onClick={onRestart}>
        <RotateCcwIcon />
        {t("actions.restart")}
      </Button>
    </motion.div>
  );
}
