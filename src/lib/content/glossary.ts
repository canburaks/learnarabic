import diacriticsFile from "@/content/diacritics.json";
import numbersFile from "@/content/numbers.json";
import phrasesFile from "@/content/phrases.json";
import type { Diacritic, NumberItem, Phrase } from "@/types/content";
import type { Locale } from "@/config/i18n";

const DIACRITICS = (diacriticsFile as { diacritics: Diacritic[] }).diacritics;
const NUMBERS = (numbersFile as { numbers: NumberItem[] }).numbers;
const PHRASES = (phrasesFile as { phrases: Phrase[] }).phrases;

const index = <T extends { id: string }>(items: T[]) => new Map(items.map((i) => [i.id, i]));
const pick = <T>(map: Map<string, T>, ids: readonly string[]) =>
  ids.map((id) => map.get(id)).filter((x): x is T => Boolean(x));

const D = index(DIACRITICS);
const N = index(NUMBERS);
const P = index(PHRASES);

export const getAllDiacritics = () => DIACRITICS;
export const getDiacritic = (id: string) => D.get(id);
export const getDiacritics = (ids: readonly string[]) => pick(D, ids);

export const getAllNumbers = () => NUMBERS;
export const getNumber = (id: string) => N.get(id);
export const getNumbers = (ids: readonly string[]) => pick(N, ids);

/** All phrases; with a locale, only those meant for that audience (e.g. "I'm from Turkey" is tr-only). */
export const getAllPhrases = (locale?: Locale) =>
  locale ? PHRASES.filter((p) => !p.audiences || p.audiences.includes(locale)) : PHRASES;
/** The reply this audience should learn for a phrase (audience override first). */
export const getReplyId = (phrase: Phrase, locale: Locale): string | undefined =>
  phrase.replyIdByAudience?.[locale] ?? phrase.replyId;
export const getPhrase = (id: string) => P.get(id);
export const getPhrases = (ids: readonly string[]) => pick(P, ids);
