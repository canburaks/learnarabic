import { masteryWeight } from "@/features/activities/generators/adaptive";
import { weightedPick } from "@/features/activities/generators/random";
import { ActivityConfig } from "@/features/activities/shared/constants";

const REPEAT_DECAY = 0.3;

/**
 * Picks `rounds` items adaptively: weak items (by mastery) come up more often,
 * already-asked items are damped, and no item appears more than `maxRepeatsPerItem`
 * times (so tiny pools end early).
 *
 * Interleaving: an item is not repeated within the last `interleaveWindow` picks
 * (when the pool allows), and `isRelated` items (e.g. confusable letters) are boosted
 * right after each other so look-alikes are practised mixed, not in blocks.
 */
export const pickSequence = <T,>(
  items: readonly T[],
  rounds: number,
  identity: (item: T) => string,
  masteryKey: (item: T) => string,
  isRelated?: (a: T, b: T) => boolean,
): T[] => {
  if (items.length === 0) return [];
  const limit = Math.min(rounds, items.length * ActivityConfig.maxRepeatsPerItem);
  const counts = new Map<string, number>();
  const out: T[] = [];
  const recent: string[] = [];
  let previous: T | undefined;
  for (let i = 0; i < limit; i++) {
    const open = items.filter((it) => (counts.get(identity(it)) ?? 0) < ActivityConfig.maxRepeatsPerItem);
    const outsideWindow = open.filter((it) => !recent.includes(identity(it)));
    const notPrevious = open.filter((it) => previous === undefined || identity(it) !== identity(previous));
    const pool = outsideWindow.length > 0 ? outsideWindow : notPrevious.length > 0 ? notPrevious : open;
    if (pool.length === 0) break;
    const prior = previous;
    const picked = weightedPick(pool, (it) => {
      const base = masteryWeight(masteryKey(it)) * REPEAT_DECAY ** (counts.get(identity(it)) ?? 0);
      return prior !== undefined && isRelated?.(it, prior) ? base * ActivityConfig.interleaveRelatedBoost : base;
    });
    const id = identity(picked);
    counts.set(id, (counts.get(id) ?? 0) + 1);
    recent.push(id);
    if (recent.length > ActivityConfig.interleaveWindow) recent.shift();
    previous = picked;
    out.push(picked);
  }
  return out;
};
