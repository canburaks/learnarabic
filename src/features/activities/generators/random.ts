/** Small, dependency-free randomness helpers for question generators. */

export const shuffle = <T,>(items: readonly T[]): T[] => {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const sample = <T,>(items: readonly T[], n: number): T[] => shuffle(items).slice(0, n);

export const pickOne = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

/** Weighted pick: higher weight → more likely. */
export const weightedPick = <T,>(items: readonly T[], weight: (item: T) => number): T => {
  const weights = items.map((i) => Math.max(weight(i), 0.0001));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
};

/**
 * Distractors: prefer "similar" items first (e.g. same letter family) so the
 * exercise trains real discrimination, then fill from the rest of the pool.
 */
export const pickDistractors = <T,>(
  correct: T,
  pool: readonly T[],
  count: number,
  isSimilar: (a: T, b: T) => boolean = () => false,
  isSame: (a: T, b: T) => boolean = (a, b) => a === b,
): T[] => {
  const others = pool.filter((p) => !isSame(p, correct));
  const similar = shuffle(others.filter((p) => isSimilar(p, correct)));
  const rest = shuffle(others.filter((p) => !isSimilar(p, correct)));
  return [...similar, ...rest].slice(0, count);
};
