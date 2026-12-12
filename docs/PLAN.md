# PLAN.md — Harf Harf build plan

Tick a box (`- [x]`) as soon as its task is finished and verified. Unticked = still missing.
Every finished task also gets a line in [CHANGELOG.md](../CHANGELOG.md). Conventions: [AGENTS.md](../AGENTS.md).

## Curriculum map

| # | Section (`id`) | Owner | Lessons (target) |
|---|---|---|---|
| 1 | Script basics (`script-basics`) | Agent A | direction & joining · four forms · non-connectors · dots & skeletons · first vowel marks · first words |
| 2 | Letter families (`letter-families`) | Agent A | ا ب ت ث · ن ي · ج ح خ · د ذ · ر ز و · س ش · ص ض · ط ظ · ع غ · ف ق · ك ل · م ه |
| 3 | Special forms (`special-forms`) | Agent A | hamza (ء أ إ) · hamza on و ي · ة tā' marbūṭa · ى alif maqṣūra · لا lām-alif & آ madda |
| 4 | Harakat & long vowels (`vowels`) | Agent B | fatha/kasra/damma · long vowels · sukun & shadda · tanwin · reading syllables |
| 5 | Sun & moon letters (`sun-moon`) | Agent B | the article ال · sun letters · moon letters · practice |
| 6 | Numbers (`numbers`) | Agent B | digits ٠–٩ · 1–10 words · 11–100 · prices · phones & plates |
| 7 | Reading practice (`reading-practice`) | Agent B | Turkish cognates · street signs · places · food & menus |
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
- [x] AGENTS.md, PLAN.md, CHANGELOG.md, DESIGN.md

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

## Phase 4 — Learning strategy v3 (see LEARNING-STRATEGY.md, CURRICULUM.md v3)

Ownership for this phase (Phase 1 table still applies otherwise):

| Agent | Owns in Phase 4 |
|---|---|
| **Coordinator** | strategy docs, `src/types/**`, `src/config/**`, `src/stores/**`, `src/lib/**`, `src/hooks/**`, `src/components/arabic/**`, `src/content/{letters.json (dots, lookalikes), audio.json, curriculum.json}`, `scripts/validate-content.ts`, `src/features/{home,curriculum,lesson,progress,review}/**`, `src/pages/**` (new pages), locales `common, home, curriculum, lesson, progress, review` |
| **A — Alphabet content** | `src/content/{minimal-pairs.json, loans.json}`, `src/content/sections/{script-basics,letter-families,special-forms}.json`, locales `letters, section-script-basics, section-letter-families, section-special-forms` |
| **B — Reading content** | `src/content/{false-friends.json, phrases.json, words/reading.json}`, `src/content/sections/{vowels,sun-moon,numbers,reading-practice,survival-phrases}.json`, locales `false-friends, phrases, words-reading, section-vowels, section-sun-moon, section-numbers, section-reading-practice, section-survival-phrases` |
| **C — New activities** | new folders `src/features/activities/{minimal-pair,write-recall,reverse-loan,false-friend,sign-read}/**`, `src/features/activities/registry.ts`, `src/features/glyph/**` (TracePad options), `src/features/practice/**`, locales `activities, practice` |
| **F — Feedback & blocks** | existing activity folders (`form-identify … trace`, not registry), `src/features/activities/shared/**`, `src/features/activities/shell/**`, `src/features/lesson-blocks/**`, `src/features/alphabet/**`, locales `feedback, alphabet` |

### Contracts (Coordinator)
- [x] LEARNING-STRATEGY.md; CURRICULUM.md v3; this phase
- [x] Scheduler + progress store v2 (persist migration from Leitner boxes, local days, per-item history, learned rule, same-day credit once)
- [x] Letter `dots` + `lookalikes` data; `describeLetterDifference`
- [x] Types + loaders + validator for `minimal-pair`, `write-recall`, `reverse-loan`, `false-friend`, `sign-read`; content files `minimal-pairs.json`, `loans.json`, `false-friends.json`; namespaces `feedback`, `false-friends`, `review`
- [x] Audio layer: `content/audio.json` clip manifest → Web Speech with voice rotation → fallback; `SpeakButton` on it
- [x] Forgiving streak + weekly goal; can-do milestones config

### Product (Coordinator)
- [x] `/today` page: due reviews first (interleaved, capped), then next lesson; becomes main nav entry + home CTA
- [x] Progress page v3: learned / learning / due per kind, milestones, forgiving streak
- [x] Lesson recap: "N items entered your review queue, next review tomorrow"
- [x] Home "how it works" rewritten around the method (no efficacy claims)

### Agent C — New activities
- [x] `minimal-pair` (audio with voice rotation; labelled sound-knowledge fallback)
- [x] `write-recall` (draw from memory on a blank pad → reveal model → self-check + coverage)
- [x] `reverse-loan` (Turkish word → which Arabic letter hides behind the sound; lures = Turkish sound group)
- [x] `false-friend` (Arabic word + Turkish look-alike → real Arabic meaning)
- [x] `sign-read` (unvoweled word as on a sign → meaning; reveal voweled form + English line)
- [x] Practice hub entries for the new activities; review uses them

### Agent F — Feedback & blocks
- [x] Elaborated feedback in all 11 existing activities (chosen vs correct, named difference)
- [x] Lures from `lookalikes` + family; interleaving in letter-recognize
- [x] Letter spotlight + letter page: articulation, "hidden in Turkish words", dots, audio via `useAudio`

### Agent A — Alphabet content
- [x] Letters locale: `articulation` + `hiddenIn` for all letters; hard nine without false anchors
- [x] `minimal-pairs.json` (letter, length, gemination contrasts) + `loans.json`
- [x] Letter-family lessons: minimal-pair drills, write-recall, reverse-loan; short/long drill in first-vowels

### Agent B — Reading content
- [x] `false-friends.json` + locale; reading-practice lessons "false friends" and "signs without vowels"
- [x] Length + gemination drills in vowels; sign-read in reading lessons
- [x] Survival phrases: "Gulf sounds & variety" lesson; verified Gulf rows (أبا, وين, شو, الحين, وايد, شعلومك) marked Dubai-sourced

### Integration (Coordinator)
- [x] `pnpm validate:strict` + `pnpm build` green; browser QA tr/en, 375px; review loop across a simulated second day

### Blocked on owner (do not tick without the owner)
- [ ] Check loans + `hiddenIn` against TDK etymology (written from memory; least certain: zeka, tayyare, zarf, kâtip, hilâl, darbe; hatır, cümle, lütuf, yevmiye)
- [ ] Native review of the Turkish wording in `feedback.json` (new elaborated-feedback strings)
- [ ] Review unsourced Gulf rows: `marhabtayn`, `mashkur`, `dughri`, `ala-tul`, `bas-ashuf`, `mumkin-tiid`, `mumkin-khasm`, `ma-fi-mushkila`, `shakhbarak`; doubtful false friends `takdim`, `farz`
- [ ] Recorded native audio (Gulf + MSA) or vendor TTS decision (cost, licence)
- [ ] Native Gulf-speaker review of every Gulf row; Holes / Leung et al. checks
- [ ] Field photo audit of real signs, menus, price tags
- [ ] Check every English loan etymology against OED / Etymonline (Agent B could only reach Wiktionary; doubtful: carat, kebab, kismet, dirham, dinar — loans via or from other languages) and common spellings of the international words (برجر/برغر, سندويتش, كابتشينو)
- [ ] Native English-speaker review of the `en` copy (written by agents)
- [ ] Teacher review (or recording) of the stroke data: order and direction of every form, especially the `authored` ones (ع head, ص/ض, ف/ق, و, ي loops; joined ه); then set `reviewStatus: "teacher-reviewed"`

## Phase 5 — Handwriting strokes (see research/reports/Arabic handwriting letter distinctions.md)

- [x] Stroke data contract (`LetterStroke`, `LetterStrokes`, `StrokeKind/Source/Review`) + loader `lib/content/strokes.ts`; validator checks dot counts, path inside the glyph, coverage of every core form
- [x] Authoring tools `scripts/strokes/` (skeleton + waypoint plans → centrelines, check sheets, narration dump; README)
- [x] Centrelines for all 100 core letter forms (`src/content/strokes/<family>.json`)
- [x] Stroke player: pen draws each stroke, visible pen lifts (rise, shadow, air travel, landing), numbered starts, step controls, 0.5×/1×, scrub, right/left hand, generated tr/en "how to move" text, reduced-motion step mode
- [x] Pen-hold guide (side view, tripod contact points, pressure, smudging, hand-specific advice, evidence note)
- [x] Wired into the letter page ("How to write it"), letter panels, lesson glyph-trace blocks (full player + pen-hold accordion), forms-table preview
- [ ] Non-core forms (hamza carriers, ة, ى, لا) — still the outline animation
- [ ] Word-level joining animation (letters linked in one word, dots after the word)
- [ ] Narration: describe loops entered from a join (medial/final ف ق ع) and teeth "up and back down"
- [ ] Qalam / broad-nib mode (angle-driven thick-thin) — only after a teacher review

## Phase 8 — Explainer cards (card-content method; DESIGN.md §6.3)

One idea per card: diagram panel, title, body, "Like …" example. Lesson blocks and a home deck.

- [x] Contract: `explainer` block, `features/explainers` (card, markup, diagram registry per area), `.dg-*` tokens, `SvgArabicText`, validator, `/dev/explainers` gallery
- [x] Home: six-card deck "The script in six ideas"; diagrams on "How it works"
- [x] Lesson cards (41), mostly converted intros: script-basics, numbers, letter-families, special-forms, vowels, sun-moon, reading-practice, survival-phrases
- [ ] Native-speaker review of the card copy and the articulation diagrams (places of articulation are schematic)
- [ ] Optional: export the home deck as social PNG cards (card-content renderer) once the copy is reviewed

## Phase 7 — Location-neutral content

The course was framed around relocating to Abu Dhabi. All copy is now location-neutral; Gulf
Arabic stays as the spoken-register example (MSA vs Gulf badges unchanged).

- [x] Remove Abu Dhabi / UAE / Dubai framing from home, meta, footer, curriculum and every section (tr + en)
- [x] Drop the `uae` word tag; tip variant `uae` → `everyday` ("In everyday life" / "Günlük hayatta")
- [x] Replace place-name words (أبوظبي, دبي, الشارقة, الإمارات) with general ones (مدينة, صيدلية, الأرض); العين = "the eye; the spring"
- [x] Lesson `abu-dhabi-signs` → `street-signs` (progress store v3 migrates saved keys)
- [x] UAE-only facts (emergency numbers, +971, AED, plates, metro) rewritten as general guidance

## Phase 6 — Two audiences: Turkish and English speakers (see LEARNING-STRATEGY P6, CURRICULUM §2.6b)

English text was a translation of the Turkish-speaker course. Each locale now serves its own
learners; persona for `en`: English speakers (location-neutral since Phase 7).

### Contracts (Coordinator) — done
- [x] `audiences?: Locale[]` on lessons and blocks; curriculum loaders take a locale; `getStaticPaths` builds only visible lessons
- [x] Renames: `turkishHint` → `bridgeHint` (letters, diacritics), tip variant `turkish` → `bridge` (label per locale), `Loan.turkish` → `word`, `FalseFriend.turkish` → `lookalike` (+ `lookalikeMeaning`); `audience` on loans and false friends; `soundGroups` per audience; `WordTag.EnglishCognate`
- [x] Today queue, smart review, practice and progress counts filter loans / false friends / lessons by audience
- [x] Validator: audience-aware key parity (optional fields may differ), block ⊆ lesson audiences, every lesson has blocks for each of its audiences, bridge activities match their audience
- [x] Turkish-only content gated `audiences: ["tr"]`: 32 Turkish tips, `turkish-cognates` and `false-friends` lessons, `quiz-loans` blocks

### Agent A — en letters, diacritics, contrasts
- [x] `en/letters.json`: bridgeHint, sound, articulation, tip for English speakers; hiddenIn = English words of Arabic origin (cited) or removed
- [x] `en/diacritics.json`, `en/contrasts.json` for English speakers; propose the en minimal-pair selection

### Agent B — English bridges data + reading practice
- [x] English-in-Arabic word collection (UAE spellings) and its shared lesson (tr + en text)
- [x] English loans (`audience: "en"`, English sound groups) with cited etymologies; optional meaning-drift set
- [x] en-only reading-practice lessons (English loans, meaning drift)

### Agent C — en copy for the other seven sections
- [x] Rewrite `en/section-*.json` for English speakers; add `audiences: ["en"]` bridge tips where English has a real angle

### Agent D — en words, phrases, numbers, UI copy
- [x] `en/words-*.json` notes, `en/phrases.json`, `en/numbers.json`, activities/feedback/home/common/meta (tagline)

### Integration (Coordinator)
- [x] Phrases can carry `audiences` and `replyIdByAudience` ("Where are you from?" → Turkey for tr, the UK for en)
- [x] en `quiz-loans` blocks per letter family from Agent B's loans; en minimal-pair selection
- [x] Build, both locales in the browser (home, letter page, gated lesson, en reverse-loan, Today with tr progress)

## Phase 9 — SEO: Turkish homepage targets "Arapça okuma" (see research/notes/seo-arapca-okuma.md)

- [x] Intent research for "Arapça okuma" (script reading first; Kur'an/tecvid a side branch; live SERP not verified)
- [x] Homepage-only title/description (`home:meta.*`), keyword in H1 and FAQ H2; site-wide defaults unchanged
- [x] `PageHead`: og:description/type/site_name/locale, twitter card; canonical + hreflang + og:url
- [x] Home FAQ section (6 intent questions, answers kept in SSR HTML while collapsed); validator checks its keys
- [x] Production domain as the default `SITE_URL` (`config/site.ts`)
- [x] `robots.txt` + `sitemap.xml`
- [x] Noindex thin pages (practice, Today, Progress) and leave them out of the sitemap
- [x] Cut the sitemap to 78 pages: lessons and letter variants noindexed too
- [x] Give the 8 section pages their own text: guide + four questions (`section-<id>` → `page.*`)
- [ ] Native-speaker review of the section guides
- [ ] After 2–3 months of Search Console data: review noindex choices using real impressions and clicks
- [ ] After deploy: submit the sitemap in Google Search Console
- [ ] Check the live google.com.tr SERP and Search Console queries; adjust title/FAQ

## Later / ideas (not scheduled)

- [ ] Phrase-match: avoid offering an MSA phrase and its Gulf twin (same meaning + tag) as choices in one question
- [ ] Keep write-recall self-ratings apart from recognition mastery (today both write `letter:id:position`)
- [ ] Remove `activities.json` keys no longer used (sunMoon.isSun/isMoon/explain*, letterRecognize.isLetter)

- [ ] Speaking track usable from day one (transliteration + audio, no script)
- [ ] Glossary tooltips for remaining jargon

- [ ] Recorded native audio (Gulf + MSA) instead of speech synthesis
- [x] Spaced-repetition daily review queue across all sections (Phase 4 → `/today`)
- [ ] Gulf dialect mini-course
