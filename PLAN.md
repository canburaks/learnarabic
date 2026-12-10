# PLAN.md — Harf Harf build plan

Tick a box (`- [x]`) as soon as its task is finished and verified. Unticked = still missing.
Every finished task also gets a line in [CHANGELOGS.md](CHANGELOGS.md). Conventions: [AGENTS.md](AGENTS.md).

## Curriculum map

| # | Section (`id`) | Owner | Lessons (target) |
|---|---|---|---|
| 1 | Script basics (`script-basics`) | Agent A | direction & joining · four forms · non-connectors · dots & skeletons · first vowel marks · first words |
| 2 | Letter families (`letter-families`) | Agent A | ا ب ت ث · ن ي · ج ح خ · د ذ · ر ز و · س ش · ص ض · ط ظ · ع غ · ف ق · ك ل · م ه |
| 3 | Special forms (`special-forms`) | Agent A | hamza (ء أ إ) · hamza on و ي · ة tā' marbūṭa · ى alif maqṣūra · لا lām-alif & آ madda |
| 4 | Harakat & long vowels (`vowels`) | Agent B | fatha/kasra/damma · long vowels · sukun & shadda · tanwin · reading syllables |
| 5 | Sun & moon letters (`sun-moon`) | Agent B | the article ال · sun letters · moon letters · practice |
| 6 | Numbers (`numbers`) | Agent B | digits ٠–٩ · 1–10 words · 11–100 · prices · phones & plates |
| 7 | Reading practice (`reading-practice`) | Agent B | Turkish cognates · Abu Dhabi signs · places · food & menus |
| 8 | Everyday phrases (`survival-phrases`) | Agent B | greetings · courtesy · at work · shopping & taxi · restaurant · emergencies (MSA vs Gulf) |

## Ownership (parallel agents — never edit paths you do not own)

| Agent | Owns |
|---|---|
| **Coordinator** | `package.json`, lockfile, `next*.config.*`, `src/config/**`, `src/types/**`, `src/stores/**`, `src/hooks/**`, `src/lib/{arabic,content,i18n,progress}/**`, `src/components/{ui,arabic,layout,providers,common}/**`, `src/features/{home,curriculum,lesson,progress}/**`, `src/pages/{_app,_document,index,404,progress}.tsx`, `src/pages/learn/**`, `src/styles/**`, `src/content/{curriculum.json,home/**}`, locales `common, home, curriculum, lesson, progress`, docs |
| **A — Alphabet content** | `src/content/letters.json` (`examples` only), `src/content/words/alphabet.json`, `src/content/sections/{script-basics,letter-families,special-forms}.json`, locales `letters, words-alphabet, section-script-basics, section-letter-families, section-special-forms` |
| **B — Reading content** | `src/content/{diacritics,numbers,phrases}.json`, `src/content/words/reading.json`, `src/content/sections/{vowels,sun-moon,numbers,reading-practice,survival-phrases}.json`, locales `diacritics, numbers, phrases, words-reading, section-vowels, section-sun-moon, section-numbers, section-reading-practice, section-survival-phrases` |
| **C — Activities & practice** | `src/features/activities/**`, `src/features/practice/**`, `src/pages/practice/**`, locales `activities, practice` |
| **D — Explorer, blocks & glyphs** | `src/features/lesson-blocks/**`, `src/features/glyph/**`, `src/features/alphabet/**`, `src/lib/glyph/**`, `src/pages/alphabet/**`, locale `alphabet` |

## Phase 0 — Foundation (Coordinator)

- [x] Scaffold Next.js 16 Pages Router + TypeScript + Tailwind v4 + ESLint (pnpm)
- [x] next-i18next v16 (tr default, en) with `public/locales`, `loadTranslations` helper
- [x] shadcn/ui init (radix-nova) + base components (button, card, badge, tabs, dialog, sheet, progress, tooltip, toggle(-group), switch, slider, separator, scroll-area, dropdown-menu, sonner, skeleton, accordion, navigation-menu, breadcrumb, kbd)
- [x] Design tokens in `globals.css` (surfaces, brand, form colour code, section accents, Arabic type scale, dark mode) + DESIGN.md
- [x] Fonts: Plus Jakarta Sans, Amiri, Noto Naskh Arabic; Amiri WOFF in `public/fonts` for glyph outlines
- [x] Content contract `src/types/content.ts` (letters, words, diacritics, numbers, phrases, blocks, activities, curriculum)
- [x] `letters.json` generated from Unicode data (37 letters, joining types, presentation forms verified)
- [x] Arabic engine: `lib/arabic/unicode.ts`, `lib/arabic/shaping.ts` (positions, ZWJ forms, lam-alif clusters)
- [x] Typed content loaders (`lib/content/*`) + curriculum index (8 sections) + seed lesson `script-basics/four-forms`
- [x] Zustand stores (settings, progress w/ Leitner mastery) with safe hydration
- [x] App shell: header, mobile nav, locale switcher, theme toggle, settings sheet, footer, PageHead, 404
- [x] Arabic primitives: `ArabicText`, `LetterForm`, `ShapedWord`, `SpeakButton`, `useSpeech`
- [x] Pages: home (animated forms showcase), `/learn`, `/learn/[sectionId]`, `/learn/[sectionId]/[lessonId]`, `/progress`
- [x] Lesson renderer + block registry contract + activity registry contract (stubs)
- [x] Activity shell (`useActivitySession`, `ActivityShell`, `ChoiceGrid`, summary) + adaptive/random generators
- [x] Reference activity `form-identify`; reference blocks `intro`, `tip`
- [x] Content validator `pnpm validate:content` (locale parity, example-word positions, ids, strip checks)
- [x] AGENTS.md, PLAN.md, CHANGELOGS.md, DESIGN.md

## Phase 1 — Parallel work

### Agent A — Alphabet content
- [x] `letters` locale: `sound`, `turkishHint`, `tip`, `mnemonic` for all 37 letters (tr + en)
- [x] Example words for every core letter × every available position (validator-clean), Turkish cognates preferred
- [x] Section `script-basics`: 5 lessons (direction & joining, four forms, non-connectors, dots & skeletons, first words)
- [x] Section `letter-families`: 8 lessons (one per family group, each with spotlight/compare/table/anatomy/joining/trace + ≥2 activities)
- [x] Section `special-forms`: 4 lessons (hamza seats, tā' marbūṭa, alif maqṣūra, lām-alif & madda)
- [x] `pnpm validate:content` passes with no letter warnings

### Agent B — Reading content
- [x] `diacritics.json` + locale (fatha, kasra, damma, sukun, shadda, 3× tanwin, madda, dagger alif, long ā/ī/ū)
- [x] `numbers.json` + locale (0–10, 11–20, tens, 100, 1000; Eastern digits)
- [x] `phrases.json` + locale (≥40 phrases, 8 categories, MSA/Gulf register, reply pairs)
- [x] `words/reading.json` + locale (sun/moon article words, Turkish cognates, UAE signs/places/food; ids prefixed `r-`)
- [x] Sections `vowels` (5), `sun-moon` (4), `numbers` (4), `reading-practice` (4), `survival-phrases` (5) lessons
- [x] `pnpm validate:content` passes

### Agent C — Activities & practice
- [x] `letter-recognize` (family-aware distractors, difficulty)
- [x] `find-letter` (tap letter occurrences inside words via `ShapedWord`)
- [x] `word-builder` (tap isolated letters in order; word joins live)
- [x] `position-predict` (predict a letter's form in a word slot)
- [x] `diacritic-match`
- [x] `sun-moon-sort`
- [x] `number-match`
- [x] `phrase-match` (meaning + reply pairs)
- [x] `listen-pick` (speech; transliteration fallback when no Arabic voice)
- [x] `trace` activity wrapper (uses `TracePad` from `@/features/glyph`)
- [x] Practice hub `/practice` + `/practice/[activityType]` (configurable letter sets, smart review of weakest items)
- [x] `activities` + `practice` locales complete (tr + en)

### Agent D — Explorer, blocks & glyphs
- [x] `GlyphStroke`: opentype.js outline drawing animation (stroke → fill), replay, loading fallback
- [x] `TracePad`: pointer drawing over a guide glyph, coverage + overshoot scoring, clear/check/hint
- [x] Blocks: `letter-spotlight`, `letter-compare`, `forms-table`, `word-anatomy`, `joining-demo`, `glyph-trace`
- [x] Blocks: `diacritic-spotlight`, `number-grid`, `phrase-list`, `word-list`
- [x] Alphabet explorer `/alphabet` (grid, filters: family / non-connectors / sun-moon, "show all in form X")
- [x] Letter page `/alphabet/[letterId]` (glyph animation, forms, examples in words, family, prev/next)
- [x] `alphabet` locale complete (tr + en)

## Phase 2 — Integration & QA (Coordinator)

- [x] Merge agent reports; resolve shared-file requests; fix cross-agent id collisions
- [x] `pnpm check` + `pnpm build` green
- [x] Browser QA: tr & en home, lesson, joining + non-joining letter pages, every activity once
- [x] Verify medial/final forms render connected (zoomed screenshots) in Amiri and Noto Naskh
- [x] Progress persists across reload; settings (harakat, colours, font, scale) apply everywhere
- [x] Mobile layout (375px) for home, lesson, activities, explorer
- [x] `pnpm validate:strict` green

## Phase 3 — Curriculum for comprehension (see CURRICULUM.md)

- [x] Audit v1 curriculum and write CURRICULUM.md (principles, lesson anatomy, learning path)
- [x] Schema: computed lesson minutes, `recommendedAfter`, required `goals`/`recap` (validator)
- [x] Step-by-step lesson player (goals, steps, skip, recap, state kept across steps)
- [x] Soft path hints on section cards/pages; "continue where you left off" on home
- [x] Agent A: `first-vowels` lesson in script-basics, concrete-first lesson 1 & four-forms, `first-words` uses vowels
- [x] Agent A: split letter-family lessons to ≤ 3 new letters (د ذ · ر ز و · س ش · ص ض · ط ظ · ع غ · ف ق · ك ل), split hamza
- [x] Agent A: goals + recap + interleaved activities for script-basics, letter-families, special-forms
- [x] Agent B: goals + recap + interleaved activities for vowels, sun-moon, numbers, reading-practice, survival-phrases; vowels re-framed as "in depth"
- [x] Section titles/descriptions updated for the new path (vowels in depth, phrases any time)
- [x] `pnpm validate:strict` + `pnpm build` green; browser QA of the player (desktop + 375px, tr + en)
- [ ] Native-speaker review of the new Phase 3 text (goals/recaps, first-vowels tip, thick-letter vowel note, loanword examples)

## Later / ideas (not scheduled)

- [ ] Speaking track usable from day one (transliteration + audio, no script)
- [ ] Glossary tooltips for remaining jargon

- [ ] Recorded native audio (Gulf + MSA) instead of speech synthesis
- [ ] Hand-authored centreline stroke paths for real stroke-order animation
- [ ] Spaced-repetition daily review queue across all sections
- [ ] Gulf dialect mini-course
