import { useEffect, useMemo, useState } from "react";
import { ReviewConfig } from "@/config/learning";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProgressStore } from "@/stores/progress-store";
import { collectReviewItems, getDueItems, milestoneProgress, queueStats } from "@/lib/progress/review-queue";
import { computeStreak } from "@/lib/progress/streak";
import { useAudience } from "@/hooks/use-audience";

/** Re-evaluate "now" periodically so items become due while the page is open. */
const CLOCK_TICK_MS = 60_000;

/**
 * Everything the Today and Progress pages need about the review queue.
 * Returns `isReady: false` until the persisted stores hydrate (no SSR mismatch).
 */
export const useReviewQueue = () => {
  const isHydrated = useHydrated();
  const mastery = useProgressStore((s) => s.mastery);
  const studyDays = useProgressStore((s) => s.studyDays);
  const audience = useAudience();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), CLOCK_TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const items = useMemo(() => collectReviewItems(mastery, audience), [mastery, audience]);
  const due = useMemo(() => getDueItems(items, now, ReviewConfig.dailyReviewCap), [items, now]);
  const stats = useMemo(() => queueStats(items, now), [items, now]);
  const milestones = useMemo(() => milestoneProgress(items), [items]);
  const streak = useMemo(() => computeStreak(studyDays), [studyDays]);

  return { isReady: isHydrated, now, refresh: () => setNow(Date.now()), items, due, stats, milestones, streak };
};
