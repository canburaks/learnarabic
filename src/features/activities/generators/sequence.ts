import { masteryWeight } from "@/features/activities/generators/adaptive";
import { weightedPick } from "@/features/activities/generators/random";
import { ActivityConfig } from "@/features/activities/shared/constants";

const REPEAT_DECAY = 0.3;

/**
 * Picks `rounds` items adaptively: weak items (by mastery) come up more often,
 * already-asked items are damped, immediate repeats are avoided, and no item
 * appears more than `maxRepeatsPerItem` times (so tiny pools end early).
 */
export const pickSequence = <T,>(
  items: readonly T[],
  rounds: number,
  identity: (item: T) => string,
  masteryKey: (item: T) => string,
): T[] => {
  if (items.length === 0) return [];
  const limit = Math.min(rounds, items.length * ActivityConfig.maxRepeatsPerItem);
  const counts = new Map<string, number>();
  const out: T[] = [];
  let previous: string | undefined;
  for (let i = 0; i < limit; i++) {
    const open = items.filter((it) => (counts.get(identity(it)) ?? 0) < ActivityConfig.maxRepeatsPerItem);
    const fresh = open.filter((it) => identity(it) !== previous);
    const pool = fresh.length > 0 ? fresh : open;
    if (pool.length === 0) break;
    const picked = weightedPick(pool, (it) => masteryWeight(masteryKey(it)) * REPEAT_DECAY ** (counts.get(identity(it)) ?? 0));
    const id = identity(picked);
    counts.set(id, (counts.get(id) ?? 0) + 1);
    previous = id;
    out.push(picked);
  }
  return out;
};
