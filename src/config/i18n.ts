/**
 * Locale + namespace registry. Single source of truth for app code.
 * Mirrors `next-i18next.config.js` (which must stay CommonJS for next-i18next).
 */
export const Locale = {
  Turkish: "tr",
  English: "en",
} as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

export const DEFAULT_LOCALE: Locale = Locale.Turkish;
export const LOCALES: readonly Locale[] = [Locale.Turkish, Locale.English];

/** Every translation namespace (= one JSON file per locale in public/locales/{lng}/). */
export const Namespace = {
  Common: "common",
  Home: "home",
  Curriculum: "curriculum",
  Alphabet: "alphabet",
  Lesson: "lesson",
  Activities: "activities",
  Practice: "practice",
  Progress: "progress",
  Letters: "letters",
  Diacritics: "diacritics",
  Numbers: "numbers",
  Phrases: "phrases",
  WordsAlphabet: "words-alphabet",
  WordsReading: "words-reading",
  WordsInternational: "words-international",
  /** Elaborated feedback strings for activities. */
  Feedback: "feedback",
  /** Minimal-pair contrast texts (id → title, a, b). */
  Contrasts: "contrasts",
  /** Turkish–Arabic false friends (id → arabicMeaning, turkishMeaning, note?). */
  FalseFriends: "false-friends",
  /** Today page (daily review). */
  Review: "review",
} as const;
export type Namespace = (typeof Namespace)[keyof typeof Namespace];

/** Section namespaces follow a fixed rule so content and code never drift. */
const SECTION_NAMESPACE_PREFIX = "section-";
export const sectionNamespace = (sectionId: string) => `${SECTION_NAMESPACE_PREFIX}${sectionId}`;

/** Namespaces holding vocabulary/glossary data that most learning pages need. */
const CONTENT_NAMESPACES: readonly string[] = [
  Namespace.Letters,
  Namespace.Diacritics,
  Namespace.Numbers,
  Namespace.Phrases,
  Namespace.WordsAlphabet,
  Namespace.WordsReading,
  Namespace.WordsInternational,
  Namespace.Contrasts,
  Namespace.FalseFriends,
];

/** BCP-47 language tags used for Arabic text and speech synthesis. */
export const ARABIC_LANG = "ar";
export const SPEECH_LANG_PREFERENCES = ["ar-AE", "ar-SA", "ar-EG", "ar"] as const;

/** Namespaces needed by any page that renders lesson blocks or activities. */
export const LEARNING_NAMESPACES: readonly string[] = [
  Namespace.Lesson,
  Namespace.Activities,
  Namespace.Feedback,
  Namespace.Alphabet,
  Namespace.Curriculum,
  ...CONTENT_NAMESPACES,
];

/** Narrows a Next.js locale string (getStaticProps / router) to a supported Locale. */
export const asLocale = (locale: string | undefined): Locale =>
  LOCALES.includes(locale as Locale) ? (locale as Locale) : DEFAULT_LOCALE;
