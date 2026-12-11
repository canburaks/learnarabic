import { LockIcon, SparklesIcon } from "lucide-react";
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
      className="bg-pattern-mashrabiya relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:p-8"
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15">
        <SparklesIcon className="size-7" />
      </span>
      <div className="flex flex-1 flex-col gap-1">
        <h2 className="text-xl font-bold">{t("smartReview.title")}</h2>
        <p className="text-sm text-primary-foreground/80">
          {isReady ? t("smartReview.description", { count: weakCount }) : t("smartReview.locked")}
        </p>
      </div>
      {isReady ? (
        <Button variant="secondary" size="lg" onClick={onStart}>
          {t("smartReview.start")}
        </Button>
      ) : (
        // Locked: a readable status chip instead of a washed-out disabled button on the teal banner.
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-primary-foreground/25 px-4 py-2 text-sm font-medium text-primary-foreground/85 sm:self-auto">
          <LockIcon className="size-4" />
          {t("smartReview.start")}
        </span>
      )}
    </motion.div>
  );
}
