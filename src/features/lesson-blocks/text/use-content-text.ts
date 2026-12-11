import { useTranslation } from "next-i18next/pages";
import type { Letter, WordEntry } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { wordNamespace } from "@/lib/content/words";

/** Reads optional locale fields of one content item: `<ns>:<id>.<field>`; missing → undefined. */
const useOptionalFields = <K extends string>(
  ns: string,
  id: string,
  fields: readonly K[],
): Record<K, string | undefined> => {
  const { t, i18n } = useTranslation(ns);
  const entries = fields.map((field) => {
    const key = `${id}.${field}`;
    return [field, i18n.exists(key, { ns }) ? t(key) : undefined] as const;
  });
  return Object.fromEntries(entries) as Record<K, string | undefined>;
};

const LETTER_FIELDS = ["name", "sound", "bridgeHint", "tip", "mnemonic", "articulation", "hiddenIn"] as const;
export type LetterText = Record<(typeof LETTER_FIELDS)[number], string | undefined> & { displayName: string };

/** Localised letter text; `displayName` falls back to the scholarly transliteration. */
export const useLetterText = (letter: Letter): LetterText => {
  const fields = useOptionalFields(Namespace.Letters, letter.id, LETTER_FIELDS);
  return { ...fields, displayName: fields.name ?? letter.translit };
};

/** Returns a function resolving any letter's display name. */
export const useLetterName = (): ((letter: Letter) => string) => {
  const { t, i18n } = useTranslation(Namespace.Letters);
  return (letter) => {
    const key = `${letter.id}.name`;
    return i18n.exists(key, { ns: Namespace.Letters }) ? t(key) : letter.translit;
  };
};

const WORD_FIELDS = ["meaning", "translit", "note"] as const;
export type WordText = Record<(typeof WORD_FIELDS)[number], string | undefined>;

export const useWordText = (word: WordEntry): WordText =>
  useOptionalFields(wordNamespace(word.collection), word.id, WORD_FIELDS);

const DIACRITIC_FIELDS = ["name", "description", "bridgeHint"] as const;
export const useDiacriticText = (id: string) => useOptionalFields(Namespace.Diacritics, id, DIACRITIC_FIELDS);

const NUMBER_FIELDS = ["name", "note"] as const;
export const useNumberText = (id: string) => useOptionalFields(Namespace.Numbers, id, NUMBER_FIELDS);

const PHRASE_FIELDS = ["meaning", "translit", "usage"] as const;
export const usePhraseText = (id: string) => useOptionalFields(Namespace.Phrases, id, PHRASE_FIELDS);
