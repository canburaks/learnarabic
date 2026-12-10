import diacriticsFile from "@/content/diacritics.json";
import numbersFile from "@/content/numbers.json";
import phrasesFile from "@/content/phrases.json";
import type { Diacritic, NumberItem, Phrase } from "@/types/content";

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

export const getAllPhrases = () => PHRASES;
export const getPhrase = (id: string) => P.get(id);
export const getPhrases = (ids: readonly string[]) => pick(P, ids);
