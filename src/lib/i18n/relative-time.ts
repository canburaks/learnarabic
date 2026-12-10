const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const MINUTE_MS = 60_000;

/** "in 3 days" / "tomorrow" / "in 2 hours", localised with Intl.RelativeTimeFormat. */
export const formatRelativeTime = (target: number, now: number, locale: string): string => {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const diff = target - now;
  if (Math.abs(diff) >= DAY_MS) return rtf.format(Math.round(diff / DAY_MS), "day");
  if (Math.abs(diff) >= HOUR_MS) return rtf.format(Math.round(diff / HOUR_MS), "hour");
  return rtf.format(Math.max(Math.round(diff / MINUTE_MS), 1), "minute");
};
