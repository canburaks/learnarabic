import { useMemo, useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProgressStore } from "@/stores/progress-store";
import { ALL_ACTIVITY_TYPES, practiceActivityKey } from "@/features/practice/constants";
import { buildPracticeSpec } from "@/features/practice/lib/build-spec";
import { createDefaultSelection } from "@/features/practice/lib/default-selection";
import { ActivityCard } from "@/features/practice/hub/activity-card";
import { SmartReviewCard } from "@/features/practice/hub/smart-review-card";
import { buildSmartReviewSteps } from "@/features/practice/smart-review/build-steps";
import { SmartReviewRunner } from "@/features/practice/smart-review/smart-review-runner";
import { collectWeakItems } from "@/features/practice/smart-review/weak-items";
import { useAudience } from "@/hooks/use-audience";

export function PracticeHub() {
  const { t } = useTranslation(Namespace.Practice);
  const isHydrated = useHydrated();
  const mastery = useProgressStore((s) => s.mastery);
  const activities = useProgressStore((s) => s.activities);
  const [isReviewing, setIsReviewing] = useState(false);
  const audience = useAudience();

  const availability = useMemo(() => {
    const selection = createDefaultSelection();
    return new Map(ALL_ACTIVITY_TYPES.map((type) => [type, buildPracticeSpec(type, selection, audience) !== null]));
  }, [audience]);
  const weakItems = useMemo(() => collectWeakItems(mastery, audience), [mastery, audience]);
  const steps = useMemo(() => buildSmartReviewSteps(weakItems), [weakItems]);
  // Freeze the plan when the review starts so answering never reshuffles the steps.
  const [plan, setPlan] = useState(steps);

  if (!isHydrated) return <Skeleton className="h-64 w-full rounded-3xl" />;

  if (isReviewing) {
    return <SmartReviewRunner steps={plan} onExit={() => setIsReviewing(false)} />;
  }

  return (
    <div className="flex flex-col gap-10">
      <SmartReviewCard
        weakCount={steps.length > 0 ? weakItems.length : 0}
        onStart={() => {
          setPlan(steps);
          setIsReviewing(true);
        }}
      />
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">{t("hub.allTitle")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_ACTIVITY_TYPES.map((type, index) => (
            <ActivityCard
              key={type}
              type={type}
              index={index}
              isAvailable={availability.get(type) ?? false}
              bestAccuracy={activities[practiceActivityKey(type)]?.bestAccuracy}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
