import loansFile from "@/content/loans.json";
import falseFriendsFile from "@/content/false-friends.json";
import pairsFile from "@/content/minimal-pairs.json";
import type { FalseFriend, LoansFile, MinimalPair } from "@/types/content";
import type { Locale } from "@/config/i18n";

/*
 * Learner-language bridges (loans, false friends) and sound contrasts (minimal pairs).
 * Loans and false friends belong to one audience (tr / en). Lookups by id are global
 * (ids are unique); "all" lists and "exists" checks take the learner's locale.
 */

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

/** Every loan of every audience (validator / tooling only). */
export const getAllLoansUnfiltered = () => LOANS;
export const getAllLoans = (locale: Locale) => LOANS.filter((l) => l.audience === locale);
export const getLoan = (id: string) => L.get(id);
export const getLoans = (ids: readonly string[]) => pick(L, ids);
/** Is this a loan for this locale's learners? (Progress from another locale stays hidden.) */
export const isLoanFor = (id: string, locale: Locale) => L.get(id)?.audience === locale;
/** Arabic letters the learner's language merged into one sound (tr "z" → ز ذ ض ظ). */
export const getSoundGroup = (locale: Locale, sound: string): string[] => LOANS_FILE.soundGroups[locale]?.[sound] ?? [];
export const getSoundGroups = (locale: Locale): Record<string, string[]> => LOANS_FILE.soundGroups[locale] ?? {};

/** Every false friend of every audience (validator / tooling only). */
export const getAllFalseFriendsUnfiltered = () => FRIENDS;
export const getAllFalseFriends = (locale: Locale) => FRIENDS.filter((f) => f.audience === locale);
export const getFalseFriend = (id: string) => F.get(id);
export const getFalseFriends = (ids: readonly string[]) => pick(F, ids);
export const isFalseFriendFor = (id: string, locale: Locale) => F.get(id)?.audience === locale;

export const getAllMinimalPairs = () => PAIRS;
export const getMinimalPair = (id: string) => M.get(id);
export const getMinimalPairs = (ids: readonly string[]) => pick(M, ids);
