/** Local-calendar day helpers (study days and review credit use the learner's local date). */

const pad = (n: number) => String(n).padStart(2, "0");

/** yyyy-mm-dd in the learner's local time zone. */
export const localDay = (ts: number = Date.now()): string => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/** Midnight (local) at the start of the day containing `ts`. */
export const startOfLocalDay = (ts: number): number => {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

/** `days` local days after the start of the day containing `ts` (DST-safe). */
export const addLocalDays = (ts: number, days: number): number => {
  const d = new Date(startOfLocalDay(ts));
  d.setDate(d.getDate() + days);
  return d.getTime();
};

/** Whole local days from day string `a` to day string `b` (b − a). */
export const daysBetween = (a: string, b: string): number => {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
};
