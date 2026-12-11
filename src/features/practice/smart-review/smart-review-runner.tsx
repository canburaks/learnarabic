import { useState } from "react";
import { ArrowRightIcon, CheckIcon, XIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { ActivitySpec } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Namespace } from "@/config/i18n";
import { SMART_REVIEW_KEY } from "@/features/practice/constants";
import { ActivityRunner } from "@/features/practice/runner/activity-runner";

interface SmartReviewRunnerProps {
  steps: ActivitySpec[];
  onExit: () => void;
}

/** Walks through the smart-review steps; each step is a normal activity. */
export function SmartReviewRunner({ steps, onExit }: SmartReviewRunnerProps) {
  const { t } = useTranslation(Namespace.Practice);
  const [stepIndex, setStepIndex] = useState(0);
  const [isStepDone, setIsStepDone] = useState(false);
  const step = steps[stepIndex];
  const isLast = stepIndex + 1 >= steps.length;

  const advance = () => {
    if (isLast) return onExit();
    setStepIndex((i) => i + 1);
    setIsStepDone(false);
  };

  if (!step) return null;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Progress value={((stepIndex + (isStepDone ? 1 : 0)) / steps.length) * 100} className="h-1.5 flex-1" />
        <span className="text-sm text-muted-foreground tabular-nums">
          {t("smartReview.step", { current: stepIndex + 1, total: steps.length })}
        </span>
        <Button variant="ghost" size="sm" onClick={onExit}>
          <XIcon />
          {t("smartReview.exit")}
        </Button>
      </div>
      <ActivityRunner
        key={stepIndex}
        spec={step}
        activityKey={SMART_REVIEW_KEY}
        onComplete={() => setIsStepDone(true)}
      />
      {isStepDone && (
        <Button size="lg" className="self-end" onClick={advance}>
          {isLast ? <CheckIcon /> : null}
          {t(isLast ? "smartReview.finish" : "smartReview.next")}
          {isLast ? null : <ArrowRightIcon />}
        </Button>
      )}
    </div>
  );
}
