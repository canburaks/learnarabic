import { SparklesIcon } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { Spring } from "@/config/motion";

interface SmartReviewCardProps {
  /** Number of weak items found; 0 → locked until the learner has practised. */
  weakCount: number;
  onStart: () => void;
}

export function SmartReviewCard({ weakCount, onStart }: SmartReviewCardProps) {
  const { t } = useTranslation(Namespace.Practice);
  const isReady = weakCount > 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={Spring.gentle}
      className="bg-primary text-primary-foreground bg-pattern-mashrabiya relative flex flex-col gap-4 overflow-hidden rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <span className="bg-primary-foreground/15 grid size-14 shrink-0 place-items-center rounded-2xl">
        <SparklesIcon className="size-7" />
      </span>
      <div className="flex flex-1 flex-col gap-1">
        <h2 className="text-xl font-bold">{t("smartReview.title")}</h2>
        <p className="text-primary-foreground/80 text-sm">
          {isReady ? t("smartReview.description", { count: weakCount }) : t("smartReview.locked")}
        </p>
      </div>
      <Button variant="secondary" size="lg" disabled={!isReady} onClick={onStart}>
        {t("smartReview.start")}
      </Button>
    </motion.div>
  );
}
