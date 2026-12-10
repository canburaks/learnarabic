/**
 * Content model — THE contract between JSON content (src/content/**) and code.
 *
 * Rules
 * - Language-neutral data (Arabic text, codepoints, ids) lives in src/content/*.json.
 * - Every human-readable string lives in public/locales/{tr,en}/<namespace>.json,
 *   keyed by the ids defined here. See AGENTS.md → "Content model".
 * - `pnpm validate:content` enforces the rules below.
 */

/* ───────────────────────────── Script primitives ───────────────────────────── */

export const LetterPosition = {
  Isolated: "isolated",
  Initial: "initial",
  Medial: "medial",
  Final: "final",
} as const;
export type LetterPosition = (typeof LetterPosition)[keyof typeof LetterPosition];

/** Visual (reading) order of positions, right → left in a word. */
export const LETTER_POSITIONS: readonly LetterPosition[] = [
  LetterPosition.Isolated,
  LetterPosition.Initial,
  LetterPosition.Medial,
  LetterPosition.Final,
];

/**
 * Joining behaviour (derived from Unicode ArabicShaping joining types):
 * - dual:  connects on both sides → 4 forms (ب)
 * - right: connects only to the previous (right-hand) letter → isolated + final (ا د ذ ر ز و)
 * - none:  never connects → isolated only (ء)
 */
export const JoiningType = {
  Dual: "dual",
  Right: "right",
  None: "none",
} as const;
export type JoiningType = (typeof JoiningType)[keyof typeof JoiningType];

/** Where a letter's dots sit (drives "what is the difference?" feedback). */
export const DotPosition = {
  None: "none",
  Above: "above",
  Below: "below",
} as const;
export type DotPosition = (typeof DotPosition)[keyof typeof DotPosition];

export interface LetterDots {
  count: 0 | 1 | 2 | 3;
  position: DotPosition;
}

/** Hex codepoints (e.g. "FE91") of Arabic Presentation Forms-B, per position. */
export type PresentationForms = Partial<Record<LetterPosition, string>>;

/* ───────────────────────────────── Letters ─────────────────────────────────── */

export interface Letter {
  /** Stable slug, also the i18n key in the `letters` namespace. */
  id: string;
  /** Base (contextual) character(s), e.g. "ب" or "لا". */
  char: string;
  /** Alphabetical (abjadī/hijā'ī) order. */
  order: number;
  /** true for the 28 core letters; false for hamza seats, ة, ى, لا. */
  isCore: boolean;
  joining: JoiningType;
  /** Shared skeleton (rasm) family id, e.g. "ba" for ب ت ث. */
  family: string;
  /** Sun letter (assimilates the "l" of ال). */
  isSunLetter: boolean;
  /** Scholarly (language-neutral) transliteration. Localised hints live in locales. */
  translit: string;
  ipa: string;
  /** GENERATED from Unicode data — do not edit by hand. */
  forms: PresentationForms;
  /** Example word ids per position. Validator checks the letter really appears there. */
  examples: Partial<Record<LetterPosition, string>>;
  /** Dot count and placement (hamza and madda marks are not dots). */
  dots: LetterDots;
  /** Visually confusable letters outside the skeleton family (e.g. ن for ب in medial form). */
  lookalikes: string[];
}

/**
 * `letters` namespace shape (per letter id):
 * { name, sound, turkishHint, tip, mnemonic?, articulation?, hiddenIn? }
 * - articulation: where/how the sound is made (required for the hard letters ض ط ظ ص ع ح خ غ ق).
 * - hiddenIn: Turkish words of Arabic origin that contain this letter (comma-separated), e.g. "sabır, sahip".
 */
export interface LetterLocale {
  name: string;
  sound: string;
  turkishHint: string;
  tip: string;
  mnemonic?: string;
  articulation?: string;
  hiddenIn?: string;
}

/* ───────────────────────────────── Words ───────────────────────────────────── */

export const WordCollection = {
  Alphabet: "alphabet",
  Reading: "reading",
} as const;
export type WordCollection = (typeof WordCollection)[keyof typeof WordCollection];

export const WordTag = {
  TurkishCognate: "turkish-cognate",
  Uae: "uae",
  SunArticle: "sun-article",
  MoonArticle: "moon-article",
  Everyday: "everyday",
  Sign: "sign",
  Food: "food",
  Work: "work",
  Place: "place",
} as const;
export type WordTag = (typeof WordTag)[keyof typeof WordTag];

export interface Word {
  /** Globally unique across all word collections. */
  id: string;
  /** Unvowelled spelling (as on signs). */
  ar: string;
  /** Fully vowelled spelling (with harakat). Must strip to `ar`. */
  voweled: string;
  tags: WordTag[];
  /**
   * For sign words: the English line printed on a bilingual Abu Dhabi sign
   * (e.g. "Hospital"). Language-neutral: it is the literal sign text, the
   * built-in answer key for unvoweled sign reading.
   */
  signEn?: string;
}

/** File shape of src/content/words/<collection>.json */
export interface WordFile {
  words: Word[];
}

/** Word as returned by loaders (collection attached). */
export interface WordEntry extends Word {
  collection: WordCollection;
}

/** `words-<collection>` namespace shape (per word id): { meaning, translit, note? } */
export interface WordLocale {
  meaning: string;
  translit: string;
  note?: string;
}

/* ─────────────────────────────── Diacritics ───────────────────────────────── */

export const DiacriticKind = {
  ShortVowel: "short-vowel",
  Sukun: "sukun",
  Shadda: "shadda",
  Tanwin: "tanwin",
  Madda: "madda",
  DaggerAlif: "dagger-alif",
  LongVowel: "long-vowel",
} as const;
export type DiacriticKind = (typeof DiacriticKind)[keyof typeof DiacriticKind];

export interface Diacritic {
  id: string;
  /** The combining mark (e.g. "َ") or, for long vowels, the vowel letter. */
  mark: string;
  kind: DiacriticKind;
  /** Vowel quality the mark adds: "a" | "i" | "u" | "an" | "" … (neutral). */
  sound: string;
  /** A sample syllable showing the mark on ب, e.g. "بَ". */
  sample: string;
}
/** `diacritics` namespace: { name, description, turkishHint } per id. */

/* ──────────────────────────────── Numbers ─────────────────────────────────── */

export interface NumberItem {
  id: string;
  value: number;
  /** Eastern Arabic-Indic digits, e.g. "١٢". */
  digits: string;
  /** Number word, vowelled, e.g. "وَاحِد". */
  word: string;
}
/** `numbers` namespace: { name, note? } per id. */

/* ──────────────────────────────── Phrases ─────────────────────────────────── */

export const Register = {
  Msa: "msa",
  Gulf: "gulf",
  Both: "both",
} as const;
export type Register = (typeof Register)[keyof typeof Register];

export const PhraseCategory = {
  Greeting: "greeting",
  Courtesy: "courtesy",
  Work: "work",
  Directions: "directions",
  Shopping: "shopping",
  Food: "food",
  Emergency: "emergency",
  Smalltalk: "smalltalk",
} as const;
export type PhraseCategory = (typeof PhraseCategory)[keyof typeof PhraseCategory];

export interface Phrase {
  id: string;
  ar: string;
  voweled: string;
  register: Register;
  category: PhraseCategory;
  /** Optional id of the expected reply phrase (e.g. greeting → answer). */
  replyId?: string;
}
/** `phrases` namespace: { meaning, translit, usage? } per id. */

/* ──────────────────────────── Sound contrasts ─────────────────────────────── */

/** What a minimal pair contrasts. */
export const ContrastKind = {
  /** Two consonants Turkish speakers merge (س/ص, ت/ط …). */
  Letter: "letter",
  /** Short vs long vowel (بَ / بَا). */
  Length: "length",
  /** Single vs doubled consonant (shadda). */
  Gemination: "gemination",
} as const;
export type ContrastKind = (typeof ContrastKind)[keyof typeof ContrastKind];

/**
 * A minimal-pair set in src/content/minimal-pairs.json. Every row is a pair of
 * voweled strings that differ only in the contrast: [variantA, variantB].
 * Text: `contrasts` namespace → <id>: { title, a, b } (title of the contrast; how to hear / say side A and B).
 */
export interface MinimalPair {
  id: string;
  kind: ContrastKind;
  /** The two letters contrasted (kind = letter), in [A, B] order. */
  letterIds?: [string, string];
  /** Voweled syllables or words, each [A, B]. ≥ 3 rows. */
  rows: [string, string][];
}

/* ───────────────────────────── Turkish bridges ────────────────────────────── */

/**
 * A Turkish word of Arabic origin (src/content/loans.json). The `sound` group
 * says which Turkish sound the Arabic letter collapsed into; lures come from the
 * same group (soundGroups in loans.json).
 */
export interface Loan {
  id: string;
  /** The Turkish word as written in Turkish, e.g. "zabıta". */
  turkish: string;
  /** Character range [start, end) in `turkish` of the sound to explain. */
  highlight: [number, number];
  /** Arabic source word, unvoweled and voweled (voweled must strip to ar). */
  ar: string;
  voweled: string;
  /** The Arabic letter behind the highlighted sound. */
  letterId: string;
  /** Key of soundGroups in loans.json (z, s, h, t, k, d, glottal …). */
  sound: string;
}

export interface LoansFile {
  /** Turkish sound → Arabic letter ids that Turkish merged into it. */
  soundGroups: Record<string, string[]>;
  loans: Loan[];
}

/**
 * A Turkish–Arabic false friend (src/content/false-friends.json).
 * Text: `false-friends` namespace → <id>: { arabicMeaning, turkishMeaning, note? }.
 */
export interface FalseFriend {
  id: string;
  ar: string;
  voweled: string;
  /** The Turkish look-alike, e.g. "misafir". */
  turkish: string;
}

/* ──────────────────────────── Lesson blocks ───────────────────────────────── */

export const BlockType = {
  /** Heading + paragraph(s). Text: blocks.<id>.title / .body */
  Intro: "intro",
  /** Highlighted callout (tips, Turkish-speaker notes). Text: blocks.<id>.body */
  Tip: "tip",
  /** One letter in depth: 4 forms, sound, examples, animations. */
  LetterSpotlight: "letter-spotlight",
  /** Several look-alike letters side by side (dot differences). */
  LetterCompare: "letter-compare",
  /** Table of letters × positional forms. */
  FormsTable: "forms-table",
  /** Word split into letters, each coloured by its positional form. */
  WordAnatomy: "word-anatomy",
  /** Animated assembly: isolated letters slide together and join. */
  JoiningDemo: "joining-demo",
  /** Animated glyph drawing for a letter's forms. */
  GlyphTrace: "glyph-trace",
  /** A diacritic on sample letters, with sound. */
  DiacriticSpotlight: "diacritic-spotlight",
  /** Grid of numbers (Eastern + Western digits, words). */
  NumberGrid: "number-grid",
  /** Phrase cards with register badge (MSA / Gulf). */
  PhraseList: "phrase-list",
  /** Vocabulary cards. */
  WordList: "word-list",
  /** An interactive exercise (see ActivityType). */
  Activity: "activity",
} as const;
export type BlockType = (typeof BlockType)[keyof typeof BlockType];

export const ActivityType = {
  /** Show a glyph form → pick its position (isolated/initial/medial/final). */
  FormIdentify: "form-identify",
  /** Show a glyph → pick the letter name (distractors from same family when hard). */
  LetterRecognize: "letter-recognize",
  /** Tap every occurrence of a letter inside words. */
  FindLetter: "find-letter",
  /** Tap isolated letters in order; the word joins live. */
  WordBuilder: "word-builder",
  /** Given a word + highlighted slot, predict which form the letter takes. */
  PositionPredict: "position-predict",
  /** Match voweled syllables to their sounds. */
  DiacriticMatch: "diacritic-match",
  /** Sort "al-" words into sun / moon. */
  SunMoonSort: "sun-moon-sort",
  /** Match digits ↔ values ↔ words. */
  NumberMatch: "number-match",
  /** Match phrases ↔ meanings (and reply pairs). */
  PhraseMatch: "phrase-match",
  /** Hear it (speech synthesis) → pick it. Falls back to transliteration. */
  ListenPick: "listen-pick",
  /** Trace a letter form over a guide; scored by coverage. */
  Trace: "trace",
  /** Hear one side of a minimal pair (س/ص, short/long …) → pick which. Falls back to a labelled sound-knowledge check. */
  MinimalPair: "minimal-pair",
  /** Draw a letter form from memory on a blank pad → reveal the model → self-check. */
  WriteRecall: "write-recall",
  /** Turkish loanword → which Arabic letter hides behind the highlighted sound. */
  ReverseLoan: "reverse-loan",
  /** Arabic word with a Turkish look-alike → pick its real Arabic meaning. */
  FalseFriend: "false-friend",
  /** Unvoweled word as on a sign → pick its meaning; reveal voweled form and English line. */
  SignRead: "sign-read",
} as const;
export type ActivityType = (typeof ActivityType)[keyof typeof ActivityType];

export const ItemKind = {
  Letter: "letter",
  Word: "word",
  Phrase: "phrase",
  Number: "number",
  Diacritic: "diacritic",
  /** A minimal-pair set (id from minimal-pairs.json). */
  Contrast: "contrast",
  /** A Turkish loan (id from loans.json). */
  Loan: "loan",
  /** A false friend (id from false-friends.json). */
  FalseFriend: "false-friend",
} as const;
export type ItemKind = (typeof ItemKind)[keyof typeof ItemKind];

export const Difficulty = {
  Easy: "easy",
  Normal: "normal",
  Hard: "hard",
} as const;
export type Difficulty = (typeof Difficulty)[keyof typeof Difficulty];

interface ActivityParamsBase {
  rounds?: number;
  difficulty?: Difficulty;
}

export interface ActivityParamsMap {
  [ActivityType.FormIdentify]: ActivityParamsBase & { letterIds: string[] };
  [ActivityType.LetterRecognize]: ActivityParamsBase & { letterIds: string[] };
  [ActivityType.FindLetter]: ActivityParamsBase & { letterId: string; wordIds: string[] };
  [ActivityType.WordBuilder]: ActivityParamsBase & { wordIds: string[] };
  [ActivityType.PositionPredict]: ActivityParamsBase & { wordIds: string[] };
  [ActivityType.DiacriticMatch]: ActivityParamsBase & { diacriticIds: string[]; letterIds: string[] };
  [ActivityType.SunMoonSort]: ActivityParamsBase & { wordIds: string[] };
  [ActivityType.NumberMatch]: ActivityParamsBase & { numberIds: string[] };
  [ActivityType.PhraseMatch]: ActivityParamsBase & { phraseIds: string[] };
  [ActivityType.ListenPick]: ActivityParamsBase & { itemKind: ItemKind; itemIds: string[] };
  [ActivityType.Trace]: ActivityParamsBase & { letterId: string; positions?: LetterPosition[] };
  [ActivityType.MinimalPair]: ActivityParamsBase & { pairIds: string[] };
  [ActivityType.WriteRecall]: ActivityParamsBase & { letterIds: string[]; positions?: LetterPosition[] };
  [ActivityType.ReverseLoan]: ActivityParamsBase & { loanIds: string[] };
  [ActivityType.FalseFriend]: ActivityParamsBase & { friendIds: string[] };
  [ActivityType.SignRead]: ActivityParamsBase & { wordIds: string[] };
}

export type ActivitySpec = {
  [K in ActivityType]: { activity: K; params: ActivityParamsMap[K] };
}[ActivityType];

export interface BlockParamsMap {
  [BlockType.Intro]: Record<string, never>;
  [BlockType.Tip]: { variant?: "info" | "turkish" | "uae" | "warning" };
  [BlockType.LetterSpotlight]: { letterId: string };
  [BlockType.LetterCompare]: { letterIds: string[] };
  [BlockType.FormsTable]: { letterIds: string[] };
  [BlockType.WordAnatomy]: { wordIds: string[] };
  [BlockType.JoiningDemo]: { wordId: string };
  [BlockType.GlyphTrace]: { letterId: string; positions?: LetterPosition[] };
  [BlockType.DiacriticSpotlight]: { diacriticId: string; letterIds: string[] };
  [BlockType.NumberGrid]: { numberIds: string[] };
  [BlockType.PhraseList]: { phraseIds: string[] };
  [BlockType.WordList]: { wordIds: string[] };
  [BlockType.Activity]: ActivitySpec;
}

/**
 * A lesson block. `id` is unique within its lesson and keys optional text:
 * section namespace → lessons.<lessonId>.blocks.<blockId>.title / .body
 */
export type LessonBlock = {
  [K in BlockType]: { id: string; type: K; params: BlockParamsMap[K] };
}[BlockType];

/* ─────────────────────────── Curriculum structure ─────────────────────────── */

export const Level = {
  Beginner: "beginner",
  Elementary: "elementary",
  Intermediate: "intermediate",
} as const;
export type Level = (typeof Level)[keyof typeof Level];

/**
 * A lesson as authored in src/content/sections/<sectionId>.json.
 * Text: lessons.<id>.title / .summary / .goals (lines split by \n) / .recap
 */
export interface LessonFile {
  /** Unique within its section. */
  id: string;
  blocks: LessonBlock[];
}

/** A loaded lesson; `minutes` is estimated from its blocks (see estimateLessonMinutes). */
export interface Lesson extends LessonFile {
  minutes: number;
}

/** File shape of src/content/sections/<sectionId>.json */
export interface SectionFile {
  id: string;
  lessons: LessonFile[];
}

/** Entry in src/content/curriculum.json (section index, order = array order). */
export interface SectionMeta {
  id: string;
  /** lucide-react icon name registered in src/lib/icons.ts */
  icon: string;
  level: Level;
  /** Design token accent name (see DESIGN.md → Section accents). */
  accent: SectionAccent;
  /** Soft prerequisites (section ids). Shown as a hint — sections are never locked. */
  recommendedAfter?: string[];
}

export const SectionAccent = {
  Teal: "teal",
  Sand: "sand",
  Coral: "coral",
  Indigo: "indigo",
  Olive: "olive",
  Plum: "plum",
  Sky: "sky",
  Gold: "gold",
} as const;
export type SectionAccent = (typeof SectionAccent)[keyof typeof SectionAccent];

export interface CurriculumFile {
  sections: SectionMeta[];
}

export interface Section extends SectionMeta {
  lessons: Lesson[];
}

/* ── Handwriting strokes (src/content/strokes/<family>.json) ── */

/** What a pen stroke draws. */
export const StrokeKind = {
  /** The letter body (one continuous pen-down movement). */
  Body: "body",
  /** A dot (nuqta), added after the body. */
  Dot: "dot",
  /** Any other separate mark: the kāf bar, hamza, madda. */
  Mark: "mark",
} as const;
export type StrokeKind = (typeof StrokeKind)[keyof typeof StrokeKind];

/** Where a form's stroke order comes from (see reports/Arabic handwriting letter distinctions.md). */
export const StrokeSource = {
  /** General rules only: right to left, body first, dots after. */
  GeneralRule: "general-rule",
  /** Wightwick & Gaafar, Mastering Arabic Script (single source, ruq'a-style hand). */
  MasteringArabicScript: "mastering-arabic-script",
  /** Authored for this course without a specific source. */
  Authored: "authored",
} as const;
export type StrokeSource = (typeof StrokeSource)[keyof typeof StrokeSource];

export const StrokeReview = {
  Unreviewed: "unreviewed",
  TeacherReviewed: "teacher-reviewed",
} as const;
export type StrokeReview = (typeof StrokeReview)[keyof typeof StrokeReview];

export interface LetterStroke {
  kind: StrokeKind;
  /**
   * Monoline centreline as SVG path data, in the glyph frame used by
   * `getGlyphOutline`: font units, y down, baseline at y = 1000. Drawn from
   * the first point to the last (the stroke direction).
   */
  d: string;
  /** Written after the whole word is finished (e.g. the kāf bar, the ṭāʾ stem). */
  isDelayed?: boolean;
}

/** The typical stroke sequence of one letter form. */
export interface LetterStrokes {
  reviewStatus: StrokeReview;
  source: StrokeSource;
  strokes: LetterStroke[];
}

/** One family file: "letterId:position" → strokes. */
export type StrokesFile = Record<string, LetterStrokes>;
