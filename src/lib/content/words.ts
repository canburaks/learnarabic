import alphabetWords from "@/content/words/alphabet.json";
import readingWords from "@/content/words/reading.json";
import internationalWords from "@/content/words/international.json";
import type { WordEntry, WordFile } from "@/types/content";
import { WordCollection } from "@/types/content";
import { Namespace } from "@/config/i18n";

/** Register every word collection here (one JSON file + one namespace each). */
const COLLECTIONS: ReadonlyArray<{ collection: WordCollection; file: WordFile; namespace: string }> = [
  { collection: WordCollection.Alphabet, file: alphabetWords as WordFile, namespace: Namespace.WordsAlphabet },
  { collection: WordCollection.Reading, file: readingWords as WordFile, namespace: Namespace.WordsReading },
  {
    collection: WordCollection.International,
    file: internationalWords as WordFile,
    namespace: Namespace.WordsInternational,
  },
];

const WORDS: WordEntry[] = COLLECTIONS.flatMap(({ collection, file }) => file.words.map((w) => ({ ...w, collection })));
const BY_ID = new Map(WORDS.map((w) => [w.id, w]));

export const getAllWords = (): WordEntry[] => WORDS;
export const getWord = (id: string): WordEntry | undefined => BY_ID.get(id);
export const getWords = (ids: readonly string[]): WordEntry[] =>
  ids.map((id) => BY_ID.get(id)).filter((w): w is WordEntry => Boolean(w));

/** i18n namespace holding a word's meaning / transliteration. */
export const wordNamespace = (collection: WordCollection): string =>
  COLLECTIONS.find((c) => c.collection === collection)!.namespace;

export const WORD_COLLECTIONS = COLLECTIONS;
