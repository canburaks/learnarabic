import type { ActivitySpec } from "@/types/content";
import type { ReviewItem } from "@/lib/progress/review-queue";
import { buildSmartReviewSteps } from "@/features/practice/smart-review/build-steps";
import type { WeakItem } from "@/features/practice/smart-review/weak-items";

/**
 * Turns due items into activity steps. Most-overdue items come first; the
 * practice builder groups them by kind and interleaves look-alike letters.
 */
export const buildReviewSession = (due: ReviewItem[]): ActivitySpec[] => {
  const weak: WeakItem[] = due.map((item, i) => ({
    kind: item.kind,
    id: item.id,
    variant: item.variant,
    weakness: due.length - i,
  }));
  return buildSmartReviewSteps(weak);
};
