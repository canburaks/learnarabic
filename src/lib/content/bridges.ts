import loansFile from "@/content/loans.json";
import falseFriendsFile from "@/content/false-friends.json";
import pairsFile from "@/content/minimal-pairs.json";
import type { FalseFriend, LoansFile, MinimalPair } from "@/types/content";

/* Turkish bridges (loans, false friends) and sound contrasts (minimal pairs). */

const LOANS_FILE = loansFile as unknown as LoansFile;
const LOANS = LOANS_FILE.loans;
const FRIENDS = (falseFriendsFile as { friends: FalseFriend[] }).friends;
const PAIRS = (pairsFile as unknown as { pairs: MinimalPair[] }).pairs;

const index = <T extends { id: string }>(items: T[]) => new Map(items.map((i) => [i.id, i]));
const pick = <T>(map: Map<string, T>, ids: readonly string[]) =>
  ids.map((id) => map.get(id)).filter((x): x is T => Boolean(x));

const L = index(LOANS);
const F = index(FRIENDS);
const M = index(PAIRS);

export const getAllLoans = () => LOANS;
export const getLoan = (id: string) => L.get(id);
export const getLoans = (ids: readonly string[]) => pick(L, ids);
/** Arabic letters Turkish merged into one sound (e.g. "z" → ز ذ ض ظ). */
export const getSoundGroup = (sound: string): string[] => LOANS_FILE.soundGroups[sound] ?? [];
export const getSoundGroups = (): Record<string, string[]> => LOANS_FILE.soundGroups;

export const getAllFalseFriends = () => FRIENDS;
export const getFalseFriend = (id: string) => F.get(id);
export const getFalseFriends = (ids: readonly string[]) => pick(F, ids);

export const getAllMinimalPairs = () => PAIRS;
export const getMinimalPair = (id: string) => M.get(id);
export const getMinimalPairs = (ids: readonly string[]) => pick(M, ids);
