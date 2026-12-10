/**
 * Content validator — run with `pnpm validate:content` (add `--strict` for release checks).
 *
 * Verifies that JSON content and locale files agree, so content written by
 * humans or agents stays honest:
 *  - tr/en locale files have identical key sets and no empty strings
 *  - letters: forms match joining type; example words really contain the letter
 *    in the claimed position (computed by the shaping engine, not trusted)
 *  - words/phrases: vowelled text strips to the unvowelled text
 *  - numbers: Eastern digits match the numeric value
 *  - curriculum: every referenced id exists; every lesson/block has its text
 */
import fs from "node:fs";
import path from "node:path";
import { LOCALES, Namespace, sectionNamespace } from "@/config/i18n";
import { ActivityType, BlockType, JoiningType, type LessonBlock, LETTER_POSITIONS } from "@/types/content";
import { getAllLetters, getLetter } from "@/lib/content/letters";
import { getAllWords, getWord, wordNamespace, WORD_COLLECTIONS } from "@/lib/content/words";
import {
  getAllDiacritics,
  getAllNumbers,
  getAllPhrases,
  getDiacritic,
  getNumber,
  getPhrase,
} from "@/lib/content/glossary";
import { getSections } from "@/lib/content/curriculum";
import { findLetterPositions } from "@/lib/arabic/shaping";
import { stripDiacritics } from "@/lib/arabic/unicode";

const STRICT = process.argv.includes("--strict");
const LOCALES_DIR = path.resolve("public/locales");

const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => (STRICT ? errors : warnings).push(m);

/* ── Locale loading ── */
type Json = Record<string, unknown>;
const cache = new Map<string, Json>();
const loadNs = (lng: string, ns: string): Json | undefined => {
  const key = `${lng}/${ns}`;
  if (cache.has(key)) return cache.get(key);
  const file = path.join(LOCALES_DIR, lng, `${ns}.json`);
  if (!fs.existsSync(file)) return undefined;
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as Json;
  cache.set(key, data);
  return data;
};
const flatten = (obj: unknown, prefix = ""): Record<string, unknown> => {
  if (obj === null || typeof obj !== "object" || Array.isArray(obj)) return { [prefix]: obj };
  return Object.entries(obj as Json).reduce<Record<string, unknown>>(
    (acc, [k, v]) => ({ ...acc, ...flatten(v, prefix ? `${prefix}.${k}` : k) }),
    {},
  );
};
const hasKey = (ns: string, key: string) =>
  LOCALES.every((lng) => {
    const flat = flatten(loadNs(lng, ns) ?? {});
    // i18next plural keys: key_one / key_other
    return typeof flat[key] === "string" || typeof flat[`${key}_other`] === "string";
  });
const requireKey = (ns: string, key: string, where: string, strictOnly = false) => {
  if (!hasKey(ns, key)) (strictOnly ? warn : err)(`${where}: missing locale key ${ns}:${key} (in ${LOCALES.join("/")})`);
};

/* ── 1. Locale parity ── */
const nsFiles = new Set<string>();
for (const lng of LOCALES) {
  const dir = path.join(LOCALES_DIR, lng);
  for (const f of fs.readdirSync(dir)) if (f.endsWith(".json")) nsFiles.add(f.replace(/\.json$/, ""));
}
for (const ns of nsFiles) {
  const flats = LOCALES.map((lng) => {
    const data = loadNs(lng, ns);
    if (!data) err(`locales: ${lng}/${ns}.json is missing`);
    return flatten(data ?? {});
  });
  const [a, b] = flats;
  for (const k of Object.keys(a)) if (!(k in b) && k !== "") err(`locales: ${ns}:${k} exists in ${LOCALES[0]} but not ${LOCALES[1]}`);
  for (const k of Object.keys(b)) if (!(k in a) && k !== "") err(`locales: ${ns}:${k} exists in ${LOCALES[1]} but not ${LOCALES[0]}`);
  flats.forEach((flat, i) => {
    for (const [k, v] of Object.entries(flat)) {
      if (k === "") continue;
      if (typeof v !== "string") err(`locales: ${LOCALES[i]}/${ns}:${k} must be a string`);
      else if (v.trim() === "") err(`locales: ${LOCALES[i]}/${ns}:${k} is empty`);
    }
  });
}

/* ── 2. Letters ── */
const LETTER_REQUIRED = ["name"];
const LETTER_REQUIRED_STRICT = ["sound", "turkishHint", "tip"];
const letterIds = new Set<string>();
for (const l of getAllLetters()) {
  if (letterIds.has(l.id)) err(`letters: duplicate id ${l.id}`);
  letterIds.add(l.id);
  const formCount = Object.keys(l.forms).length;
  const expected = l.joining === JoiningType.Dual ? 4 : l.joining === JoiningType.Right ? 2 : 1;
  if (formCount !== expected) err(`letters/${l.id}: ${formCount} forms but joining=${l.joining} expects ${expected}`);
  LETTER_REQUIRED.forEach((f) => requireKey(Namespace.Letters, `${l.id}.${f}`, `letters/${l.id}`));
  LETTER_REQUIRED_STRICT.forEach((f) => requireKey(Namespace.Letters, `${l.id}.${f}`, `letters/${l.id}`, true));
  for (const [pos, wordId] of Object.entries(l.examples)) {
    if (!LETTER_POSITIONS.includes(pos as (typeof LETTER_POSITIONS)[number])) {
      err(`letters/${l.id}: unknown example position "${pos}"`);
      continue;
    }
    if (!l.forms[pos as keyof typeof l.forms]) err(`letters/${l.id}: example for "${pos}" but letter has no ${pos} form`);
    const word = getWord(wordId!);
    if (!word) {
      err(`letters/${l.id}: example word "${wordId}" does not exist`);
      continue;
    }
    const found = findLetterPositions(word.ar, l.id);
    if (!found.includes(pos as (typeof found)[number]))
      err(`letters/${l.id}: "${word.ar}" (${wordId}) has ${l.id} at [${found.join(", ") || "nowhere"}], not ${pos}`);
  }
  if (l.isCore) {
    for (const pos of LETTER_POSITIONS) {
      if (l.forms[pos] && !l.examples[pos]) warn(`letters/${l.id}: no example word for ${pos}`);
    }
  }
}

/* ── 3. Words ── */
const wordIds = new Set<string>();
for (const w of getAllWords()) {
  if (wordIds.has(w.id)) err(`words: duplicate id ${w.id} (ids are global across collections)`);
  wordIds.add(w.id);
  if (stripDiacritics(w.voweled).normalize("NFC") !== w.ar.normalize("NFC"))
    err(`words/${w.id}: voweled "${w.voweled}" does not strip to "${w.ar}"`);
  const ns = wordNamespace(w.collection);
  requireKey(ns, `${w.id}.meaning`, `words/${w.id}`);
  requireKey(ns, `${w.id}.translit`, `words/${w.id}`);
}
for (const { namespace } of WORD_COLLECTIONS) {
  const flat = flatten(loadNs(LOCALES[0], namespace) ?? {});
  for (const k of Object.keys(flat)) {
    const id = k.split(".")[0];
    if (id && !wordIds.has(id)) warn(`${namespace}: locale entry "${id}" has no word in content`);
  }
}

/* ── 4. Glossaries ── */
const uniq = (kind: string, ids: string[]) => {
  const seen = new Set<string>();
  ids.forEach((id) => (seen.has(id) ? err(`${kind}: duplicate id ${id}`) : seen.add(id)));
};
uniq("diacritics", getAllDiacritics().map((d) => d.id));
for (const d of getAllDiacritics()) {
  requireKey(Namespace.Diacritics, `${d.id}.name`, `diacritics/${d.id}`);
  requireKey(Namespace.Diacritics, `${d.id}.description`, `diacritics/${d.id}`);
}
uniq("numbers", getAllNumbers().map((n) => n.id));
const EASTERN_ZERO = 0x0660;
for (const n of getAllNumbers()) {
  const western = [...n.digits].map((c) => String((c.codePointAt(0) ?? 0) - EASTERN_ZERO)).join("");
  if (Number(western) !== n.value) err(`numbers/${n.id}: digits "${n.digits}" ≠ value ${n.value}`);
  requireKey(Namespace.Numbers, `${n.id}.name`, `numbers/${n.id}`);
}
uniq("phrases", getAllPhrases().map((p) => p.id));
for (const p of getAllPhrases()) {
  if (stripDiacritics(p.voweled).normalize("NFC") !== p.ar.normalize("NFC"))
    err(`phrases/${p.id}: voweled does not strip to ar`);
  if (p.replyId && !getPhrase(p.replyId)) err(`phrases/${p.id}: replyId "${p.replyId}" does not exist`);
  requireKey(Namespace.Phrases, `${p.id}.meaning`, `phrases/${p.id}`);
  requireKey(Namespace.Phrases, `${p.id}.translit`, `phrases/${p.id}`);
}

/* ── 5. Curriculum ── */
const checkIds = (where: string, kind: string, ids: string[] | undefined, exists: (id: string) => boolean) => {
  if (!ids || ids.length === 0) return err(`${where}: ${kind} list is empty`);
  ids.forEach((id) => !exists(id) && err(`${where}: unknown ${kind} "${id}"`));
};
const isLetter = (id: string) => Boolean(getLetter(id));
const isWord = (id: string) => Boolean(getWord(id));
const BLOCK_TYPES = new Set<string>(Object.values(BlockType));
const ACTIVITY_TYPES = new Set<string>(Object.values(ActivityType));

const checkBlock = (where: string, block: LessonBlock, ns: string, lessonId: string) => {
  const p = block.params as Record<string, unknown>;
  const ids = (k: string) => p[k] as string[] | undefined;
  const one = (k: string) => [p[k] as string];
  const text = (f: string) => hasKey(ns, `lessons.${lessonId}.blocks.${block.id}.${f}`);
  switch (block.type) {
    case BlockType.Intro:
      if (!text("title") && !text("body")) err(`${where}: intro block needs title or body text`);
      break;
    case BlockType.Tip:
      if (!text("body")) err(`${where}: tip block needs body text`);
      break;
    case BlockType.LetterSpotlight:
      checkIds(where, "letter", one("letterId"), isLetter);
      break;
    case BlockType.GlyphTrace:
      checkIds(where, "letter", one("letterId"), isLetter);
      break;
    case BlockType.LetterCompare:
    case BlockType.FormsTable:
      checkIds(where, "letter", ids("letterIds"), isLetter);
      break;
    case BlockType.WordAnatomy:
    case BlockType.WordList:
      checkIds(where, "word", ids("wordIds"), isWord);
      break;
    case BlockType.JoiningDemo:
      checkIds(where, "word", one("wordId"), isWord);
      break;
    case BlockType.DiacriticSpotlight:
      checkIds(where, "diacritic", one("diacriticId"), (id) => Boolean(getDiacritic(id)));
      checkIds(where, "letter", ids("letterIds"), isLetter);
      break;
    case BlockType.NumberGrid:
      checkIds(where, "number", ids("numberIds"), (id) => Boolean(getNumber(id)));
      break;
    case BlockType.PhraseList:
      checkIds(where, "phrase", ids("phraseIds"), (id) => Boolean(getPhrase(id)));
      break;
    case BlockType.Activity: {
      const spec = block.params as unknown as { activity: string; params: Record<string, unknown> };
      if (!ACTIVITY_TYPES.has(spec.activity)) return err(`${where}: unknown activity "${spec.activity}"`);
      const ap = spec.params ?? {};
      const list = (k: string) => ap[k] as string[] | undefined;
      switch (spec.activity) {
        case ActivityType.FormIdentify:
        case ActivityType.LetterRecognize:
          checkIds(where, "letter", list("letterIds"), isLetter);
          break;
        case ActivityType.FindLetter:
          checkIds(where, "letter", [ap.letterId as string], isLetter);
          checkIds(where, "word", list("wordIds"), isWord);
          (list("wordIds") ?? []).forEach((wid) => {
            const w = getWord(wid);
            if (w && findLetterPositions(w.ar, ap.letterId as string).length === 0)
              err(`${where}: find-letter word "${wid}" does not contain ${ap.letterId}`);
          });
          break;
        case ActivityType.WordBuilder:
        case ActivityType.PositionPredict:
        case ActivityType.SunMoonSort:
          checkIds(where, "word", list("wordIds"), isWord);
          break;
        case ActivityType.DiacriticMatch:
          checkIds(where, "diacritic", list("diacriticIds"), (id) => Boolean(getDiacritic(id)));
          checkIds(where, "letter", list("letterIds"), isLetter);
          break;
        case ActivityType.NumberMatch:
          checkIds(where, "number", list("numberIds"), (id) => Boolean(getNumber(id)));
          break;
        case ActivityType.PhraseMatch:
          checkIds(where, "phrase", list("phraseIds"), (id) => Boolean(getPhrase(id)));
          break;
        case ActivityType.ListenPick: {
          const kind = ap.itemKind as string;
          const exists: Record<string, (id: string) => boolean> = {
            letter: isLetter,
            word: isWord,
            phrase: (id) => Boolean(getPhrase(id)),
            number: (id) => Boolean(getNumber(id)),
            diacritic: (id) => Boolean(getDiacritic(id)),
          };
          if (!exists[kind]) err(`${where}: listen-pick unknown itemKind "${kind}"`);
          else checkIds(where, kind, list("itemIds"), exists[kind]);
          break;
        }
        case ActivityType.Trace:
          checkIds(where, "letter", [ap.letterId as string], isLetter);
          break;
      }
      break;
    }
    default:
      if (!BLOCK_TYPES.has((block as { type: string }).type)) err(`${where}: unknown block type "${(block as { type: string }).type}"`);
  }
};

/** Every lesson states 2–3 goals (one per line) and ends with a recap (see CURRICULUM.md §5). */
const GOAL_LINES = { min: 2, max: 3 } as const;
const checkGoalsAndRecap = (ns: string, lessonId: string, where: string) => {
  requireKey(ns, `lessons.${lessonId}.goals`, where);
  requireKey(ns, `lessons.${lessonId}.recap`, where);
  for (const lng of LOCALES) {
    const goals = flatten(loadNs(lng, ns) ?? {})[`lessons.${lessonId}.goals`];
    if (typeof goals !== "string") continue;
    const lines = goals.split("\n").filter((l) => l.trim());
    if (lines.length < GOAL_LINES.min || lines.length > GOAL_LINES.max)
      err(`${where}: ${lng} goals must have ${GOAL_LINES.min}–${GOAL_LINES.max} lines (has ${lines.length})`);
  }
};

const SECTION_IDS = new Set(getSections().map((s) => s.id));
for (const section of getSections()) {
  for (const id of section.recommendedAfter ?? []) {
    if (!SECTION_IDS.has(id)) err(`curriculum: ${section.id}.recommendedAfter references unknown section "${id}"`);
    if (id === section.id) err(`curriculum: ${section.id} cannot be recommended after itself`);
  }
}

for (const section of getSections()) {
  const ns = sectionNamespace(section.id);
  if (!loadNs(LOCALES[0], ns)) err(`sections/${section.id}: missing locale namespace ${ns}`);
  requireKey(Namespace.Curriculum, `sections.${section.id}.title`, `sections/${section.id}`);
  requireKey(Namespace.Curriculum, `sections.${section.id}.description`, `sections/${section.id}`);
  if (section.lessons.length === 0) warn(`sections/${section.id}: has no lessons yet`);
  uniq(`sections/${section.id} lessons`, section.lessons.map((l) => l.id));
  for (const lesson of section.lessons) {
    const where = `sections/${section.id}/${lesson.id}`;
    requireKey(ns, `lessons.${lesson.id}.title`, where);
    requireKey(ns, `lessons.${lesson.id}.summary`, where);
    checkGoalsAndRecap(ns, lesson.id, where);
    uniq(`${where} blocks`, lesson.blocks.map((b) => b.id));
    lesson.blocks.forEach((b) => checkBlock(`${where}#${b.id}`, b, ns, lesson.id));
  }
}

/* ── Report ── */
if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} warning(s) (become errors with --strict):`);
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length) {
  console.error(`\n✖ ${errors.length} error(s):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log(`\n✔ Content valid (${getAllLetters().length} letters, ${getAllWords().length} words, ${getSections().reduce((s, x) => s + x.lessons.length, 0)} lessons)${STRICT ? " [strict]" : ""}`);
