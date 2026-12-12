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
 *  - bridges: minimal pairs, Turkish loans and false friends are consistent
 *  - letters: dots / look-alikes are valid; the hard letters explain articulation (strict)
 */
import fs from "node:fs";
import path from "node:path";
import { LOCALES, type Locale, Namespace, sectionNamespace } from "@/config/i18n";
import {
  ActivityType,
  BlockType,
  ContrastKind,
  StrokeKind,
  StrokeReview,
  StrokeSource,
  type LetterPosition,
  DotPosition,
  JoiningType,
  type LessonBlock,
  LETTER_POSITIONS,
} from "@/types/content";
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
import { getAllSectionsUnfiltered } from "@/lib/content/curriculum";
import {
  getAllFalseFriendsUnfiltered,
  getAllLoans,
  getAllLoansUnfiltered,
  getAllMinimalPairs,
  getFalseFriend,
  getLoan,
  getMinimalPair,
  getSoundGroups,
} from "@/lib/content/bridges";
import { findLetterPositions, presentationChar } from "@/lib/arabic/shaping";
import { getAllLetterStrokes } from "@/lib/content/strokes";
import { getAvailablePositions } from "@/lib/content/letters";
import { stripDiacritics } from "@/lib/arabic/unicode";
import { getDiagram } from "@/features/explainers/diagram-registry";
import { PRODUCTION_URL } from "@/config/site";
import homeExplainers from "@/content/home/explainers.json";
import { SECTION_FAQ_IDS } from "@/lib/content/faq";
import homeFaq from "@/content/home/faq.json";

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
const hasKey = (ns: string, key: string, locales: readonly Locale[] = LOCALES) =>
  locales.every((lng) => {
    const flat = flatten(loadNs(lng, ns) ?? {});
    // i18next plural keys: key_one / key_other
    return typeof flat[key] === "string" || typeof flat[`${key}_other`] === "string";
  });
const requireKey = (
  ns: string,
  key: string,
  where: string,
  strictOnly = false,
  locales: readonly Locale[] = LOCALES,
) => {
  if (!hasKey(ns, key, locales))
    (strictOnly ? warn : err)(`${where}: missing locale key ${ns}:${key} (in ${locales.join("/")})`);
};

/*
 * Audiences (AGENTS.md §5): each locale is written for its own learners (tr = Turkish
 * speakers, en = English speakers). Content tagged `audiences` / `audience` needs text
 * only in those locales, and optional fields may exist in one locale and not the other.
 */
const OPTIONAL_LEAVES = new Set(["note", "hiddenIn", "mnemonic", "usage"]);
/** Locale-key prefix → the locales that need it (only for audience-restricted content). */
const AUDIENCE_PREFIXES = new Map<string, Map<string, readonly Locale[]>>();
const restrictPrefix = (ns: string, prefix: string, locales: readonly Locale[]) => {
  if (!AUDIENCE_PREFIXES.has(ns)) AUDIENCE_PREFIXES.set(ns, new Map());
  AUDIENCE_PREFIXES.get(ns)!.set(prefix, locales);
};
const AUDIENCE_SET = new Set<string>(LOCALES);
const checkAudiences = (where: string, audiences: unknown, within: readonly Locale[] = LOCALES): readonly Locale[] => {
  if (audiences === undefined) return within;
  if (!Array.isArray(audiences) || audiences.length === 0) {
    err(`${where}: audiences must be a non-empty array of locales`);
    return within;
  }
  audiences.forEach((a) => !AUDIENCE_SET.has(a) && err(`${where}: unknown audience "${a}"`));
  audiences.forEach(
    (a) =>
      !within.includes(a) && err(`${where}: audience "${a}" is outside its lesson's audiences (${within.join("/")})`),
  );
  return audiences.filter((a): a is Locale => within.includes(a));
};
for (const section of getAllSectionsUnfiltered()) {
  const ns = sectionNamespace(section.id);
  for (const lesson of section.lessons) {
    const lessonLocales = checkAudiences(`sections/${section.id}/${lesson.id}`, lesson.audiences);
    if (lesson.audiences) restrictPrefix(ns, `lessons.${lesson.id}`, lessonLocales);
    for (const block of lesson.blocks) {
      const where = `sections/${section.id}/${lesson.id}#${block.id}`;
      const blockLocales = checkAudiences(where, block.audiences, lessonLocales);
      if (block.audiences) restrictPrefix(ns, `lessons.${lesson.id}.blocks.${block.id}`, blockLocales);
    }
    for (const lng of lessonLocales)
      if (!lesson.blocks.some((b) => !b.audiences || b.audiences.includes(lng)))
        err(`sections/${section.id}/${lesson.id}: has no blocks for audience "${lng}"`);
  }
}
for (const f of getAllFalseFriendsUnfiltered()) restrictPrefix(Namespace.FalseFriends, f.id, [f.audience]);
for (const ph of getAllPhrases())
  if (ph.audiences) restrictPrefix(Namespace.Phrases, ph.id, checkAudiences(`phrases/${ph.id}`, ph.audiences));
/** Locales that need this key, or all locales when it is not audience-restricted (longest prefix wins). */
const localesForKey = (ns: string, key: string): readonly Locale[] => {
  const prefixes = AUDIENCE_PREFIXES.get(ns);
  if (!prefixes) return LOCALES;
  let best: { len: number; locales: readonly Locale[] } | undefined;
  for (const [prefix, locales] of prefixes)
    if ((key === prefix || key.startsWith(`${prefix}.`)) && (!best || prefix.length > best.len))
      best = { len: prefix.length, locales };
  return best?.locales ?? LOCALES;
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
  flats.forEach((flat, i) => {
    const other = flats[1 - i];
    for (const k of Object.keys(flat)) {
      if (k === "" || k in other || OPTIONAL_LEAVES.has(k.split(".").pop() ?? "")) continue;
      const needed = localesForKey(ns, k);
      if (!needed.includes(LOCALES[i]))
        warn(`locales: ${ns}:${k} exists in ${LOCALES[i]} but its content is not shown to that audience`);
      else if (needed.includes(LOCALES[1 - i]))
        err(`locales: ${ns}:${k} exists in ${LOCALES[i]} but not ${LOCALES[1 - i]}`);
    }
  });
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
const LETTER_REQUIRED_STRICT = ["sound", "bridgeHint", "tip"];
/** docs/CURRICULUM.md §2.6: the nine letters Turkish speakers substitute need an articulation note. */
const ARTICULATION_REQUIRED = ["sad", "dad", "tta", "zza", "ayn", "hha", "kha", "ghayn", "qaf"];
const DOT_POSITIONS = new Set<string>(Object.values(DotPosition));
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
    if (!l.forms[pos as keyof typeof l.forms])
      err(`letters/${l.id}: example for "${pos}" but letter has no ${pos} form`);
    const word = getWord(wordId!);
    if (!word) {
      err(`letters/${l.id}: example word "${wordId}" does not exist`);
      continue;
    }
    const found = findLetterPositions(word.ar, l.id);
    if (!found.includes(pos as (typeof found)[number]))
      err(`letters/${l.id}: "${word.ar}" (${wordId}) has ${l.id} at [${found.join(", ") || "nowhere"}], not ${pos}`);
  }
  if (!l.dots || ![0, 1, 2, 3].includes(l.dots.count) || !DOT_POSITIONS.has(l.dots.position))
    err(`letters/${l.id}: invalid dots ${JSON.stringify(l.dots)}`);
  else if ((l.dots.count === 0) !== (l.dots.position === DotPosition.None))
    err(`letters/${l.id}: dots count ${l.dots.count} does not match position "${l.dots.position}"`);
  for (const other of l.lookalikes ?? []) {
    if (other === l.id) err(`letters/${l.id}: lists itself as a look-alike`);
    else if (!getLetter(other)) err(`letters/${l.id}: unknown look-alike "${other}"`);
  }
  if (ARTICULATION_REQUIRED.includes(l.id))
    requireKey(Namespace.Letters, `${l.id}.articulation`, `letters/${l.id}`, true);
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
  if (w.signEn !== undefined && !w.signEn.trim()) err(`words/${w.id}: signEn is empty`);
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
uniq(
  "diacritics",
  getAllDiacritics().map((d) => d.id),
);
for (const d of getAllDiacritics()) {
  requireKey(Namespace.Diacritics, `${d.id}.name`, `diacritics/${d.id}`);
  requireKey(Namespace.Diacritics, `${d.id}.description`, `diacritics/${d.id}`);
}
uniq(
  "numbers",
  getAllNumbers().map((n) => n.id),
);
const EASTERN_ZERO = 0x0660;
for (const n of getAllNumbers()) {
  const western = [...n.digits].map((c) => String((c.codePointAt(0) ?? 0) - EASTERN_ZERO)).join("");
  if (Number(western) !== n.value) err(`numbers/${n.id}: digits "${n.digits}" ≠ value ${n.value}`);
  requireKey(Namespace.Numbers, `${n.id}.name`, `numbers/${n.id}`);
}
uniq(
  "phrases",
  getAllPhrases().map((p) => p.id),
);
for (const p of getAllPhrases()) {
  if (stripDiacritics(p.voweled).normalize("NFC") !== p.ar.normalize("NFC"))
    err(`phrases/${p.id}: voweled does not strip to ar`);
  if (p.replyId && !getPhrase(p.replyId)) err(`phrases/${p.id}: replyId "${p.replyId}" does not exist`);
  for (const [lng, id] of Object.entries(p.replyIdByAudience ?? {})) {
    const reply = id ? getPhrase(id) : undefined;
    if (!reply) err(`phrases/${p.id}: replyIdByAudience.${lng} "${id}" does not exist`);
    else if (reply.audiences && !reply.audiences.includes(lng as Locale))
      err(`phrases/${p.id}: reply "${id}" is not shown to ${lng} learners`);
  }
  const phraseLocales = p.audiences ?? LOCALES;
  requireKey(Namespace.Phrases, `${p.id}.meaning`, `phrases/${p.id}`, false, phraseLocales);
  requireKey(Namespace.Phrases, `${p.id}.translit`, `phrases/${p.id}`, false, phraseLocales);
}
// Meanings are answer choices (phrase-match): two identical meanings = two "correct" options.
for (const lng of LOCALES) {
  const seen = new Map<string, string>();
  for (const [id, entry] of Object.entries(loadNs(lng, Namespace.Phrases) ?? {})) {
    const meaning = String((entry as Json).meaning ?? "")
      .trim()
      .toLowerCase();
    if (!meaning) continue;
    const other = seen.get(meaning);
    if (other) warn(`phrases: ${lng} meaning of "${id}" duplicates "${other}" (ambiguous answer choice)`);
    else seen.set(meaning, id);
  }
}

/* ── 4c. Handwriting strokes ── */
{
  // Glyph outlines (same frame as getGlyphOutline: font units, baseline y = 1000).
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const opentype = require("opentype.js") as typeof import("opentype.js");
  const font = opentype.parse(
    fs.readFileSync(path.resolve("public/fonts/amiri-arabic-400.woff")).buffer as ArrayBuffer,
  );
  type Pt = [number, number];
  const flattenGlyph = (char: string): Pt[][] => {
    const polys: Pt[][] = [];
    let cur: Pt[] = [];
    let x = 0,
      y = 0;
    for (const c of font.getPath(char, 0, 1000, 1000).commands) {
      if (c.type === "M") {
        if (cur.length) polys.push(cur);
        cur = [[c.x, c.y]];
        x = c.x;
        y = c.y;
      } else if (c.type === "L") {
        cur.push([c.x, c.y]);
        x = c.x;
        y = c.y;
      } else if (c.type === "Q") {
        for (let i = 1; i <= 8; i++) {
          const t = i / 8,
            u = 1 - t;
          cur.push([u * u * x + 2 * u * t * c.x1 + t * t * c.x, u * u * y + 2 * u * t * c.y1 + t * t * c.y]);
        }
        x = c.x;
        y = c.y;
      } else if (c.type === "C") {
        for (let i = 1; i <= 8; i++) {
          const t = i / 8,
            u = 1 - t;
          cur.push([
            u ** 3 * x + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t ** 3 * c.x,
            u ** 3 * y + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t ** 3 * c.y,
          ]);
        }
        x = c.x;
        y = c.y;
      } else if (c.type === "Z") {
        if (cur.length) polys.push(cur);
        cur = [];
      }
    }
    if (cur.length) polys.push(cur);
    return polys;
  };
  const isInside = (polys: Pt[][], px: number, py: number): boolean => {
    let w = 0;
    for (const poly of polys)
      for (let i = 0; i < poly.length; i++) {
        const [x1, y1] = poly[i],
          [x2, y2] = poly[(i + 1) % poly.length];
        const cross = (x2 - x1) * (py - y1) - (px - x1) * (y2 - y1);
        if (y1 <= py) {
          if (y2 > py && cross > 0) w++;
        } else if (y2 <= py && cross < 0) w--;
      }
    return w !== 0;
  };
  /** Sample points of an M/L/C path. */
  const samplePath = (d: string): Pt[] => {
    const tokens = d.match(/[MLC]|-?\d+(?:\.\d+)?/g) ?? [];
    const pts: Pt[] = [];
    let i = 0,
      cmd = "",
      x = 0,
      y = 0;
    const num = () => Number(tokens[i++]);
    while (i < tokens.length) {
      if (/[MLC]/.test(tokens[i])) cmd = tokens[i++];
      if (cmd === "M" || cmd === "L") {
        x = num();
        y = num();
        pts.push([x, y]);
      } else if (cmd === "C") {
        const [x1, y1, x2, y2, x3, y3] = [num(), num(), num(), num(), num(), num()];
        for (let k = 1; k <= 6; k++) {
          const t = k / 6,
            u = 1 - t;
          pts.push([
            u ** 3 * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
            u ** 3 * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3,
          ]);
        }
        x = x3;
        y = y3;
      } else break;
    }
    return pts;
  };
  const NEAR = 16; // font units of tolerance around the outline
  const isNearInk = (polys: Pt[][], [px, py]: Pt) =>
    isInside(polys, px, py) ||
    [0, 1, 2, 3, 4, 5, 6, 7].some((k) =>
      isInside(polys, px + NEAR * Math.cos((k * Math.PI) / 4), py + NEAR * Math.sin((k * Math.PI) / 4)),
    );
  const KINDS = new Set<string>(Object.values(StrokeKind));
  const SOURCES = new Set<string>(Object.values(StrokeSource));
  const REVIEWS = new Set<string>(Object.values(StrokeReview));
  const all = getAllLetterStrokes();
  for (const [key, entry] of Object.entries(all)) {
    const where = `strokes/${key}`;
    const [letterId, position] = key.split(":") as [string, LetterPosition];
    const letter = getLetter(letterId);
    if (!letter || !letter.forms[position]) {
      err(`${where}: no such letter form`);
      continue;
    }
    if (!SOURCES.has(entry.source)) err(`${where}: unknown source "${entry.source}"`);
    if (!REVIEWS.has(entry.reviewStatus)) err(`${where}: unknown reviewStatus "${entry.reviewStatus}"`);
    if (!entry.strokes.length || entry.strokes[0].kind === StrokeKind.Dot)
      err(`${where}: must start with a body stroke`);
    const dots = entry.strokes.filter((st) => st.kind === StrokeKind.Dot).length;
    if (dots !== letter.dots.count) err(`${where}: ${dots} dot strokes, letter has ${letter.dots.count} dots`);
    const polys = flattenGlyph(presentationChar(letter, position)!);
    entry.strokes.forEach((st, n) => {
      if (!KINDS.has(st.kind)) err(`${where}#${n + 1}: unknown kind "${st.kind}"`);
      const pts = samplePath(st.d);
      if (pts.length < 2) {
        err(`${where}#${n + 1}: path has fewer than 2 points`);
        return;
      }
      const off = pts.filter((p) => !isNearInk(polys, p)).length;
      if (off / pts.length > 0.1) err(`${where}#${n + 1}: ${off}/${pts.length} sampled points fall outside the glyph`);
    });
  }
  for (const letter of getAllLetters().filter((l) => l.isCore)) {
    for (const position of getAvailablePositions(letter)) {
      if (!all[`${letter.id}:${position}`]) warn(`strokes: no stroke data for ${letter.id}:${position}`);
    }
  }
}

/* ── 4b. Bridges & contrasts ── */
const CONTRAST_KINDS = new Set<string>(Object.values(ContrastKind));
const MIN_PAIR_ROWS = 3;
uniq(
  "minimal-pairs",
  getAllMinimalPairs().map((m) => m.id),
);
for (const m of getAllMinimalPairs()) {
  const where = `minimal-pairs/${m.id}`;
  if (!CONTRAST_KINDS.has(m.kind)) err(`${where}: unknown kind "${m.kind}"`);
  if (m.kind === ContrastKind.Letter) {
    if (!m.letterIds || m.letterIds.length !== 2) err(`${where}: letter contrast needs exactly 2 letterIds`);
    else m.letterIds.forEach((id) => !getLetter(id) && err(`${where}: unknown letter "${id}"`));
  }
  if (m.rows.length < MIN_PAIR_ROWS) warn(`${where}: has ${m.rows.length} rows (≥ ${MIN_PAIR_ROWS} recommended)`);
  m.rows.forEach(([a, b], i) => {
    if (!a?.trim() || !b?.trim()) err(`${where}: row ${i} has an empty side`);
    else if (a.normalize("NFC") === b.normalize("NFC")) err(`${where}: row ${i} sides are identical`);
  });
  ["title", "a", "b"].forEach((f) => requireKey(Namespace.Contrasts, `${m.id}.${f}`, where));
}

for (const lng of LOCALES)
  for (const [sound, ids] of Object.entries(getSoundGroups(lng))) {
    if (ids.length < 2) err(`loans: ${lng} sound group "${sound}" needs ≥ 2 letters`);
    ids.forEach((id) => !getLetter(id) && err(`loans: ${lng} sound group "${sound}" has unknown letter "${id}"`));
    requireKey(Namespace.Activities, `reverseLoan.sounds.${sound}`, `loans: ${lng} sound group "${sound}"`, false, [
      lng,
    ]);
  }
const allLoans = LOCALES.flatMap((lng) => getAllLoans(lng));
uniq(
  "loans",
  allLoans.map((l) => l.id),
);
for (const loan of getAllLoansUnfiltered())
  if (!AUDIENCE_SET.has(loan.audience)) err(`loans/${loan.id}: unknown audience "${loan.audience}"`);
for (const loan of allLoans) {
  const where = `loans/${loan.id}`;
  const soundGroups = getSoundGroups(loan.audience);
  if (stripDiacritics(loan.voweled).normalize("NFC") !== loan.ar.normalize("NFC"))
    err(`${where}: voweled does not strip to ar`);
  const letter = getLetter(loan.letterId);
  if (!letter) err(`${where}: unknown letter "${loan.letterId}"`);
  else if (!loan.ar.includes(letter.char)) err(`${where}: "${loan.ar}" does not contain ${letter.char}`);
  const group = soundGroups[loan.sound];
  if (!group) err(`${where}: unknown sound group "${loan.sound}"`);
  else if (!group.includes(loan.letterId)) err(`${where}: ${loan.letterId} is not in sound group "${loan.sound}"`);
  const [start, end] = loan.highlight;
  if (!(start >= 0 && end > start && end <= loan.word.length))
    err(`${where}: highlight [${start}, ${end}) is outside "${loan.word}"`);
}

uniq(
  "false-friends",
  getAllFalseFriendsUnfiltered().map((f) => f.id),
);
for (const f of getAllFalseFriendsUnfiltered()) {
  const where = `false-friends/${f.id}`;
  if (!AUDIENCE_SET.has(f.audience)) err(`${where}: unknown audience "${f.audience}"`);
  if (stripDiacritics(f.voweled).normalize("NFC") !== f.ar.normalize("NFC"))
    err(`${where}: voweled does not strip to ar`);
  if (!f.lookalike.trim()) err(`${where}: look-alike is empty`);
  requireKey(Namespace.FalseFriends, `${f.id}.arabicMeaning`, where, false, [f.audience]);
  requireKey(Namespace.FalseFriends, `${f.id}.lookalikeMeaning`, where, false, [f.audience]);
}

/* ── 5. Curriculum ── */
/** Explainer cards (lesson blocks and the home deck): text, diagram, labels and card-content length limits. */
const EXPLAINER_LIMITS = { title: 6, body: 40, example: 32 } as const;
const countWords = (text: string) =>
  text
    .replace(/\*\*|\[\[|\]\]|\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
const checkExplainer = (where: string, ns: string, base: string, diagramId: string, locales: readonly Locale[]) => {
  requireKey(ns, `${base}.title`, where, false, locales);
  requireKey(ns, `${base}.body`, where, false, locales);
  const diagram = getDiagram(diagramId);
  if (!diagram) err(`${where}: unknown explainer diagram "${diagramId}" (src/features/explainers/diagram-registry.ts)`);
  diagram?.labels.forEach((k) => requireKey(ns, `${base}.labels.${k}`, `${where} diagram label`, false, locales));
  for (const lng of locales) {
    const flat = flatten(loadNs(lng, ns) ?? {});
    for (const [field, max] of Object.entries(EXPLAINER_LIMITS)) {
      const value = flat[`${base}.${field}`];
      if (typeof value === "string" && countWords(value) > max)
        warn(`${where} [${lng}]: explainer ${field} has ${countWords(value)} words (max ${max}); cut words`);
    }
  }
};
const checkIds = (where: string, kind: string, ids: string[] | undefined, exists: (id: string) => boolean) => {
  if (!ids || ids.length === 0) return err(`${where}: ${kind} list is empty`);
  ids.forEach((id) => !exists(id) && err(`${where}: unknown ${kind} "${id}"`));
};
const isLetter = (id: string) => Boolean(getLetter(id));
const isWord = (id: string) => Boolean(getWord(id));
const BLOCK_TYPES = new Set<string>(Object.values(BlockType));
const ACTIVITY_TYPES = new Set<string>(Object.values(ActivityType));

const checkBlock = (where: string, block: LessonBlock, ns: string, lessonId: string, locales: readonly Locale[]) => {
  const p = block.params as Record<string, unknown>;
  const ids = (k: string) => p[k] as string[] | undefined;
  const one = (k: string) => [p[k] as string];
  const text = (f: string) => hasKey(ns, `lessons.${lessonId}.blocks.${block.id}.${f}`, locales);
  /** Loans / false friends belong to one audience: the block must be shown to exactly that audience. */
  /** Audience-limited phrases ("I'm from Turkey") only in blocks shown to those audiences. */
  const phraseAudience = (phraseIds: string[] | undefined) =>
    (phraseIds ?? []).forEach((id) => {
      const limited = getPhrase(id)?.audiences;
      if (limited && locales.some((l) => !limited.includes(l)))
        err(`${where}: phrase "${id}" is only for ${limited.join("/")} learners; tag the block audiences`);
    });
  const sameAudience = (kind: string, audience: Locale | undefined) => {
    if (audience && (locales.length !== 1 || locales[0] !== audience))
      err(`${where}: ${kind} is for "${audience}" learners; tag the block audiences: ["${audience}"]`);
  };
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
      phraseAudience(ids("phraseIds"));
      break;
    case BlockType.Explainer:
      checkExplainer(where, ns, `lessons.${lessonId}.blocks.${block.id}`, block.params.diagram, locales);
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
          phraseAudience(list("phraseIds"));
          break;
        case ActivityType.ListenPick: {
          const kind = ap.itemKind as string;
          const exists: Record<string, (id: string) => boolean> = {
            letter: isLetter,
            word: isWord,
            phrase: (id) => Boolean(getPhrase(id)),
            number: (id) => Boolean(getNumber(id)),
            diacritic: (id) => Boolean(getDiacritic(id)),
            loan: (id) => Boolean(getLoan(id)),
            "false-friend": (id) => Boolean(getFalseFriend(id)),
          };
          if (!exists[kind]) err(`${where}: listen-pick unknown itemKind "${kind}"`);
          else checkIds(where, kind, list("itemIds"), exists[kind]);
          if (kind === "loan") (list("itemIds") ?? []).forEach((id) => sameAudience("loan", getLoan(id)?.audience));
          if (kind === "false-friend")
            (list("itemIds") ?? []).forEach((id) => sameAudience("false friend", getFalseFriend(id)?.audience));
          break;
        }
        case ActivityType.Trace:
          checkIds(where, "letter", [ap.letterId as string], isLetter);
          break;
        case ActivityType.MinimalPair:
          checkIds(where, "minimal pair", list("pairIds"), (id) => Boolean(getMinimalPair(id)));
          break;
        case ActivityType.WriteRecall:
          checkIds(where, "letter", list("letterIds"), isLetter);
          break;
        case ActivityType.ReverseLoan:
          checkIds(where, "loan", list("loanIds"), (id) => Boolean(getLoan(id)));
          (list("loanIds") ?? []).forEach((id) => sameAudience("loan", getLoan(id)?.audience));
          break;
        case ActivityType.FalseFriend:
          checkIds(where, "false friend", list("friendIds"), (id) => Boolean(getFalseFriend(id)));
          (list("friendIds") ?? []).forEach((id) => sameAudience("false friend", getFalseFriend(id)?.audience));
          break;
        case ActivityType.SignRead:
          checkIds(where, "word", list("wordIds"), isWord);
          break;
      }
      break;
    }
    default:
      if (!BLOCK_TYPES.has((block as { type: string }).type))
        err(`${where}: unknown block type "${(block as { type: string }).type}"`);
  }
};

/** Every lesson states 2–3 goals (one per line) and ends with a recap (see docs/CURRICULUM.md §5). */
const GOAL_LINES = { min: 2, max: 3 } as const;
const checkGoalsAndRecap = (ns: string, lessonId: string, where: string, locales: readonly Locale[]) => {
  requireKey(ns, `lessons.${lessonId}.goals`, where, false, locales);
  requireKey(ns, `lessons.${lessonId}.recap`, where, false, locales);
  for (const lng of locales) {
    const goals = flatten(loadNs(lng, ns) ?? {})[`lessons.${lessonId}.goals`];
    if (typeof goals !== "string") continue;
    const lines = goals.split("\n").filter((l) => l.trim());
    if (lines.length < GOAL_LINES.min || lines.length > GOAL_LINES.max)
      err(`${where}: ${lng} goals must have ${GOAL_LINES.min}–${GOAL_LINES.max} lines (has ${lines.length})`);
  }
};

const SECTION_IDS = new Set(getAllSectionsUnfiltered().map((s) => s.id));
for (const section of getAllSectionsUnfiltered()) {
  for (const id of section.recommendedAfter ?? []) {
    if (!SECTION_IDS.has(id)) err(`curriculum: ${section.id}.recommendedAfter references unknown section "${id}"`);
    if (id === section.id) err(`curriculum: ${section.id} cannot be recommended after itself`);
  }
}

for (const section of getAllSectionsUnfiltered()) {
  const ns = sectionNamespace(section.id);
  if (!loadNs(LOCALES[0], ns)) err(`sections/${section.id}: missing locale namespace ${ns}`);
  requireKey(Namespace.Curriculum, `sections.${section.id}.title`, `sections/${section.id}`);
  requireKey(Namespace.Curriculum, `sections.${section.id}.description`, `sections/${section.id}`);
  for (const key of ["metaTitle", "metaDescription", "guideTitle", "guide"])
    requireKey(ns, `page.${key}`, `sections/${section.id} page`);
  for (const id of SECTION_FAQ_IDS)
    for (const field of ["question", "answer"])
      requireKey(ns, `page.faq.${id}.${field}`, `sections/${section.id} page`);
  if (section.lessons.length === 0) warn(`sections/${section.id}: has no lessons yet`);
  uniq(
    `sections/${section.id} lessons`,
    section.lessons.map((l) => l.id),
  );
  for (const lesson of section.lessons) {
    const where = `sections/${section.id}/${lesson.id}`;
    const lessonLocales = lesson.audiences ?? LOCALES;
    requireKey(ns, `lessons.${lesson.id}.title`, where, false, lessonLocales);
    requireKey(ns, `lessons.${lesson.id}.summary`, where, false, lessonLocales);
    checkGoalsAndRecap(ns, lesson.id, where, lessonLocales);
    uniq(
      `${where} blocks`,
      lesson.blocks.map((b) => b.id),
    );
    lesson.blocks.forEach((b) => checkBlock(`${where}#${b.id}`, b, ns, lesson.id, b.audiences ?? lessonLocales));
  }
}

/* ── 6. Home explainer deck ── */
uniq(
  "home/explainers cards",
  homeExplainers.cards.map((c) => c.id),
);
for (const card of homeExplainers.cards)
  checkExplainer(`home/explainers#${card.id}`, Namespace.Home, `explainers.cards.${card.id}`, card.diagram, LOCALES);

/* ── 7. Home page meta + FAQ (SEO: the homepage has its own title/description) ── */
requireKey(Namespace.Home, "meta.title", "home");
requireKey(Namespace.Home, "meta.description", "home");
requireKey(Namespace.Home, "faq.title", "home");
uniq("home/faq items", homeFaq.items);
for (const id of homeFaq.items) {
  requireKey(Namespace.Home, `faq.items.${id}.question`, `home/faq#${id}`);
  requireKey(Namespace.Home, `faq.items.${id}.answer`, `home/faq#${id}`);
}

/* ── 8. robots.txt points at the production sitemap ── */
if (!fs.readFileSync("public/robots.txt", "utf8").includes(`Sitemap: ${PRODUCTION_URL}/sitemap.xml`))
  err(`public/robots.txt: Sitemap line must use PRODUCTION_URL (${PRODUCTION_URL})`);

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
console.log(
  `\n✔ Content valid (${getAllLetters().length} letters, ${getAllWords().length} words, ${getAllSectionsUnfiltered().reduce((s, x) => s + x.lessons.length, 0)} lessons)${STRICT ? " [strict]" : ""}`,
);
