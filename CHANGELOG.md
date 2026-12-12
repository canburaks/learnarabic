# Changelog

All notable changes, newest first. Each entry: date, author role, what changed and why.
See [PLAN.md](docs/PLAN.md) for task status and [AGENTS.md](AGENTS.md) for conventions.

## 2026-12-12

### Coordinator — Letter pages reordered around how people learn a letter
- **Why:** the stroke animation appeared three times, watching the pen and tracing were about 1,600px apart, the joining rule came long after the forms it explains, and Nun's page said no letter resembles it.
- **New order** (LEARNING-STRATEGY.md: see, recognise, produce): the letter → forms and example words → look-alike letters → write it → next letter.
- **Forms:** the joining rule is now the intro of this section. The separate "Nasıl bağlanır?" section and the colour legend are gone; the header's form buttons carry the names instead.
- **Look-alikes** (was "Aile üyeleri"): uses `getConfusableLetters`, so it includes the `lookalikes` data (ن with ب ت ث ي, و with ر). The current letter is outlined and the others link to their pages. Alif, kaf and mim have none, so the section is hidden. Letters without dots get their own hint and no "highlight dots" view.
- **Write it:** one section with the pen animation and the tracing pad side by side on desktop. The chosen form is shared by the header, the form cards and this section.
- **Shared fixes, also in lessons:** form tabs no longer spill out of their bar and run right to left like the cards; look-alikes are compact rows on phones; the "show model letter" switch is no longer stretched on phones.
- **Verified:** all 37 letters in both locales at 320, 390, 768 and 1280px, with no overflow or console errors. Page height for ب went from 3918 to 2833px on desktop and from 5572 to 4449px on a phone.

### Coordinator — Written guides on the 8 section pages
- **Why:** lessons are noindexed, so the section pages must rank for their topics, but they only listed lesson titles and summaries (0–3 words found on no other page).
- **Text:** each section page now has its own search title and description, a guide of about 170–240 words and four common questions, in both locales. Turkish and English were written separately and often ask different questions. Page-only words: 330–489.
- **Where:** `section-<id>` → `page.*`. Rendered by `features/curriculum/section-guide.tsx` under the lesson list. The validator requires every key in both locales.
- **Shared FAQ:** `features/faq/` (`FaqAccordion`, `RichParagraphs`) now serves the homepage and the section pages. Closed answers stay in the HTML.
- **Digits:** the numbers guides pair each Eastern digit with its value, "١ (1)". A plain ٠ … ٩ list is laid out right to left, so next to "0-9" a beginner would match ٩ with 0.
- **Course fixes found on the way:**
  - لو سمحت is "lev semaht" in Turkish, not "semahtî" (feminine, with a wrong long î).
  - اثنان is "isnân", in line with "selâse", not "ithnân".
  - The Numbers description says 1–1000, as the lessons do.
- **Process:** the coordinator wrote the sun and moon section as the model, and three Sonnet 5.5 writers wrote the other seven. The coordinator checked dot counts, phrases, registers and readings against the course data and fixed errors, including a claim that بيت and بنت differ by one dot.
- **Not done:** no native Turkish or Arabic editor has reviewed the text.

### Coordinator — Sitemap cut to 78 pages
- **Why:** the user wants search engines to focus on a few strong pages, not every page of the course.
- **Kept, in each locale:** the homepage, the course page, 8 section pages, the alphabet page and the 28 basic letters.
- **Now noindexed and out of the sitemap:** all lessons (102 pages; only a lesson's first step is in the HTML, and the section pages cover the topics) and the 9 letter variants (18 pages). 158 pages are noindexed in total.
- **Verified** on a production build: every page is either in the sitemap or noindexed, never both.

### Coordinator — Thin pages kept out of search
- **Why:** search results should show the homepage, lessons and letters, not pages a crawler sees as almost empty.
- **Measured:** words that appear on only one page, in the built HTML. Practice, Today and Progress pages have 9–29; lessons have 36–211 and letters 47–189. The site has no analytics, so traffic was not considered.
- **Change:** the practice hub, the 16 activities, Today and Progress (38 pages over both locales) now have `noindex, follow` and no canonical. Error pages get the same tag. `PageHead isIndexable={false}` sets it.
- **Sitemap:** 198 URLs, down from 232. robots.txt still allows these pages, because a crawler must load a page to see its noindex.
- **Kept indexed:** section pages have little text of their own, but they link to the lessons.
- **Verified** on a production build: every page is either in the sitemap or noindexed, never both.

### Coordinator — Pen-holding guide collapsed on letter pages
- **Why:** "Kalem nasıl tutulur ve hareket ettirilir" is the same on every letter page, yet it was open under "Nasıl yazılır" and repeated in an accordion under "Yaz".
- **Change:** `PenHoldGuide` is now an accordion that starts closed, and each letter page shows it once. Lesson tracing steps use the same component, so its title no longer appears twice when opened.
- **Layout:** the stroke player on letter pages now uses the full width.
- **Verified:** all 37 letter pages in both locales have exactly one guide, closed.

### Coordinator — Sitemap, robots.txt and canonical URLs
- **Why:** the live site (learnarabic.webmeister.org) had no sitemap, robots.txt, canonical or hreflang tags.
- **Domain:** `SITE_URL` now defaults to `PRODUCTION_URL` in `config/site.ts`, so canonical, hreflang and og:url are always emitted. `NEXT_PUBLIC_SITE_URL` still overrides it.
- **Sitemap:** `/sitemap.xml` (`pages/sitemap.xml.ts`, `lib/seo/sitemap.ts`) lists 232 URLs, built from the same data as each page's static paths. Today and Progress are left out because they only show the visitor's own browser data.
- **Fix after deploy:** `/en/sitemap.xml` returned a 500 on Vercel (a 404 locally); it now serves the same sitemap.
- **robots.txt:** allows everything and links the sitemap. The validator checks that its domain matches `PRODUCTION_URL`.
- **`PageHead` fixes:** lessons that exist in one locale no longer link an alternate that is a 404, and the error pages have no canonical or hreflang.
- **Verified** on a production build: every sitemap URL returns 200, its canonical is itself, and its alternates are all in the sitemap.

## 2026-12-11

### Coordinator — Turkish text written for Turkish speakers
- **Why:** much of the `tr` text mirrored the English sentence by sentence. Card examples opened with "Tıpkı … gibi" (the English "Like …" formula), titles used English Title Case, and recaps had "Tuzak: / Hatırlatma:" labels copied from "Trap: / Hook:".
- **Scope:** about 380 strings in 25 `public/locales/tr/*.json` files. The `en` locale, keys, placeholders, markup and Arabic strings are unchanged. Already-natural text was left alone.
- **Card examples:** invented scenes ("hurma kutusundaki…", "kafe tabelasındaki…") became concrete Turkish-first cases: real Arabic words, Turkish words of Arabic origin (beyit, Cebelitarık, muhatara, yemin), Osmanlıca, and Turkish names (Abdurrahman, Nasreddin) for the silent lâm.
- **Titles:** all are sentence case now ("Bir ses, birkaç koltuk").
- **Recaps:** all are natural sentences that still carry the rule, the trap and a memory hook. A final review found that "Kolay hatırla:" had become the new stock label (38 of 51), so most hooks were rewritten as plain sentences; 4 keep it.
- **Terminology, now consistent:**
  - positions: yalın · başta · ortada · sonda (the home label "tek" became "yalın");
  - marks: üstün · esre · ötre · cezm · şedde · tenvin · med, with kesre (not kesra) in parentheses;
  - letter names: Re, Lâm, Lâm-elif;
  - sun/moon: güneş/ay harfleri;
  - ال: "el- takısı" (no more "Belirli artikel");
  - "Sahte dostlar" became "Yalancı dostlar".
- **Factual fixes found while rewriting:**
  - "kapı/kâfi" was given as a pair with no length difference, but kâfi has a long â. It now uses «adet/âdet».
  - "mektep" and "tekke" were dropped as şedde examples.
  - Mustafa's â was wrongly said to survive in Turkish.
  - The ٧/٨ note in numbers was the wrong way round.
  - ؤ is non-joining "vav gibi", not "elif gibi".
  - The ayın articulation is now yutak, not gırtlak.
  - ظ no longer claims a "kalın z" in Gulf speech; the Gulf sounds lesson says the interdentals are kept. The `en` letter page still has the old claim.
  - Recap transliterations now match the phrases.
  - "ğ gibi" for غ and "kalın k'ya karşılık gelir" for ق are now marked yaklaşık (CURRICULUM §6).
- **Docs:** CURRICULUM.md has a new §6c, "Turkish is written as Turkish": sentence case, no "Tıpkı" template, recap form and the fixed term list.
- **Process:** the coordinator piloted the home page and "Yazının temelleri", then wrote a style brief with real before/after pairs. Six Sonnet 5.5 writers each rewrote their own set of files, and the coordinator gated the result:
  - key set, placeholders and Arabic preserved;
  - no "Tıpkı", Title Case or recap labels left;
  - card length within limits;
  - `validate:strict` and `check` pass;
  - a 390 px sweep of every lesson passes;
  - a random sample was read against the old text.
- **Not done:** no native Turkish editor has reviewed the text. A few anchors from memory (muhatara, beis, sülüs, hamse) are worth a second look.

### Coordinator — Turkish homepage targets "Arapça okuma"
- **Why:** the Turkish homepage should rank for "Arapça okuma". Before this it used the site-wide title ("Arapça harfleri öğren") and had no text answering what searchers ask.
- **Research:** `docs/research/notes/seo-arapca-okuma.md`. The intent is mostly reading the script (letters and harakat); Kur'an/tecvid is a side branch. A live Google results page could not be checked.
- **Homepage copy:**
  - The homepage now has its own `home:meta.title` and `meta.description`: "Arapça Okuma Öğren: Harfler ve Harekeler, Ücretsiz · Harf Harf".
  - The site-wide `common:meta.*` defaults are unchanged, so other pages don't compete for the keyword.
  - The H1 is now "Arapça okuma öğren: …", and the hero subtitle mentions "Arapça okumayı".
- **FAQ:**
  - New H2 "Arapça okuma: sık sorulan sorular" with six intent questions: where to start, how long it takes, reading without harakat, Kur'an, Arabic-origin Turkish words, cost.
  - It lives in `features/home/home-faq.tsx`, with ids in `content/home/faq.json`.
  - Answers are force-mounted, so the collapsed ones are still in the static HTML.
  - The Kur'an answer says plainly that the course doesn't teach tecvid or recitation.
  - The en locale has its own English-speaker FAQ. Its title is now "Learn to Read Arabic: Letters, Forms and Vowels" and its H1 is unchanged.
- **`PageHead`** now adds og:description, og:type, og:site_name, og:locale and its alternate, and twitter:card. Canonical, hreflang (tr/en/x-default) and og:url are emitted only when `NEXT_PUBLIC_SITE_URL` is set; the repo had no production domain.
- **Validator:** checks the home meta keys and every FAQ question and answer in both locales.
- **Process:** the research, code and copy were done by Sonnet 5.5 subagents in parallel. The coordinator reviewed them and fixed collapsed FAQ answers that were showing, caused by the shadcn content wrapper's data-state and its measured height.

### Coordinator — Arabic letters overflowing their boxes
- **Why:** in many diagrams, Arabic tails, dots and marks crossed the box outline. The diagram text was centred as if it were Latin, but Arabic ink reaches far below the baseline. In "Başta aynı, yalında farklı", the dots of ي, the very thing the card teaches, sat on the border.
- **Diagrams:** resized boxes and re-centred words in 18 of the 45 diagrams (16 files) so every glyph has ~15 units of clearance from borders, labels, badges and the panel edge:
  - home: reading direction, non-connectors, optional vowels, silent lam;
  - nun/ya tails, hamza seats, seat ranking, alif maqsura dots;
  - syllable blocks, article attach, lam sun/moon, ones then tens, two meanings;
  - chain direction and chain break, plus the sun/moon fork.
  - A script measured the ink of all 133 Arabic words against their boxes and labels; none cross now.
- **Pages:** fixed-size letter boxes that broke with descenders or a larger Arabic size setting now grow with the glyph:
  - the find-letter prompt box;
  - the diacritic spotlight square and its letter cards (marked letters get `leading-[2]`);
  - the letter page's form buttons, which clipped the dots of ي;
  - the alphabet tile's hover row now has more bottom padding.
  - Stress-tested at the largest Arabic size setting (1.6×). The alphabet tiles, word-builder tiles, glyph-trace tabs and letter pager now grow too, and the logo glyph keeps a fixed size.
  - The marked-letter line height was being dropped by class merging (a line height placed before a font size); it now comes after.
- **Gold vowel marks:** in the vowel lessons the highlighted mark (fatha, kasra, tanwin, shadda…) was drawn black. A combining mark is shaped into one glyph cluster with its letter, and browsers paint the cluster in one colour. `MarkedLetter` now draws the whole cluster in gold and lays the bare letter exactly over it in the normal ink, so only the mark shows gold (light and dark checked). Long-vowel letters (ا ي و) are separate glyphs and are still coloured directly.
- DESIGN.md §6.3 now has the clearance rule for diagrams and the "no fixed-height letter boxes" rule for HTML.

### Coordinator — design pass (web-design skill)
- **Contrast (WCAG 1.4.3 / 1.4.11):**
  - In light mode the form colours, coral and success failed AA as small text. Diagram labels render at 10–14 px, and medial was 3.1:1. They are now ≥ 4.5:1 on diagram panels (initial 4.7, medial 4.6, final 4.9, coral 4.8, success 4.9). The four form hues stay distinct.
  - Text on the correct/wrong feedback tints passes too: success 4.7 and destructive 4.9 (destructive is slightly darker). The "completed" badge (white on success) went from 3.5 to 5.3.
  - Coral keeps its brighter value in dark mode, which now has its own override.
- **Gold as ink:** `--gold` (1.95:1) painted the very diacritic a lesson teaches, plus sun icons, the trophy and diagram strokes. A new `gold-ink` token (3.6:1) handles anything drawn *with* gold; `gold` stays for fills and highlights.
- **Focus:** plain links and focusable regions now get a solid 2 px ring on keyboard focus (before, only a faint 50 % outline). Lesson rows get the same ring as section cards.
- **Section page:** the first unfinished lesson is marked "Sıradaki / Up next" (an inline badge, so the list does not shift after hydration), with a filled number and a primary border. The redundant empty circle on every row became a chevron.
- **Lesson header:** removed the section badge, which repeated the back link's text.
- **Header:** the active nav pill slides between items (one shared indicator, MOTION-009). The glass header is more opaque, so text scrolling under the logo leaves a much fainter smudge.
- **Alphabet:** the result count opens the results under a divider instead of floating between the filters and the grid.
- **Small print:** the Today review explanation, the "after review" note and the alphabet form-filter help are now `text-sm` (they were 12 px).
- **Motion:** smooth scrolling only when reduced motion is off, in CSS and in the two JS scrolls (lesson step change, home card dots). The wrong-answer shake uses a custom ease-in-out curve (MOTION-002/003).
- Documented in DESIGN.md §2 (gold-ink, contrast floor, focus and selection).

### Coordinator — UI/UX pass (desktop + mobile, light + dark)
- **Why:** a screen-by-screen review of every page at 1280 px and 390 px turned up layout bugs on phones and friction in the lesson player.
- **Bugs fixed:**
  - Lesson goals that contain Arabic ("Be (ب) harfini…") broke into columns, because each text fragment was a separate flex item. The recap's ticked goals now isolate Arabic too.
  - The letter page was wider than a phone screen, so the whole page zoomed out. The stroke-player card was a grid item without `min-w-0`, and the prev/next letter pager could not shrink for long names (ta marbūṭa, alif maqṣūra). Every page and every lesson's first step was swept at 390 px.
  - The letter page had no `<h1>`; the letter name is now the page heading.
- **Lesson player:**
  - After the first step the header turns compact (title only), so answer choices are on screen without scrolling on phones.
  - The step bar is sticky under the site header and names the current step ("Adım 4 / 9 · Be hangi biçimde?").
  - Step segments are 32 px tall on touch.
  - Back / Continue are 44 px on phones and respect the safe-area inset.
  - After a step change the page scrolls to the new step's start (measured after render, below the sticky bar).
- **Touch targets:**
  - Header controls are 40 px on phones.
  - Audio buttons get an invisible ≥ 44 px hit area.
  - Stroke-player controls are ≥ 40 px on phones.
- **Home:** on phones the explainer deck is a swipeable row (scroll-snap, the next card peeking, position dots that scroll to a card), which saves about 3,000 px of scrolling. Tablet and desktop keep the grid.
- **Polish:**
  - The mobile menu has icons, larger rows and an icon accent on the active item.
  - Lesson prose uses `foreground/80` instead of the muted grey.
  - The locked smart-review action is a readable lock chip instead of a washed-out disabled button.
  - The progress page no longer stretches the streak card.
  - The duplicate colour legend on the alphabet page is removed (the form chips carry the key).

### Coordinator + Agents (home, script/numbers, letter families, forms/vowels, sun-moon/reading/phrases) — Phase 8: explainer cards
- **Why:** key rules were taught as paragraphs. The *card-content* method gives each rule one card: a diagram, a short title, one idea and a concrete everyday example. A learner can take the rule in at a glance and remember it by its picture (dual coding; CURRICULUM §2.3 example before rule).
- **Contract (Coordinator):**
  - New lesson block `explainer` (`params.diagram: "<area>/<name>"`). Text goes in `blocks.<id>.title|kicker?|body|example?|labels.<key>`.
  - Components in `features/explainers`: `ExplainerCard`, `CardText` (`**bold**`, `*italic*`, `[[accent]]`), `DiagramSvg`, and a diagram registry with one folder per area. `SvgArabicText` renders Arabic inside SVG.
  - `.dg-*` diagram role classes in `globals.css` map to theme tokens, so diagrams work in light and dark.
  - `BLOCK_MINUTES.explainer = 1`. The lesson eyebrow reads "Key idea" / "Ana fikir".
  - The validator checks the text, diagram ids, label keys and length limits (title ≤ 6, body ≤ 40, example ≤ 32 words).
  - Dev-only gallery `/dev/explainers` (404 in production) for QA.
- **Home:**
  - New deck "The script in six ideas" / "Yazı altı fikirde": right to left, four forms, the six non-connectors, dots make the letter, vowel marks are optional, the silent lām.
  - "How it works" tiles now carry diagrams: letter → word, recognise → write, and review intervals 1 · 3 · 7 · 16 · 35 · 75 · 150 days.
- **Lessons:** 41 cards, mostly converting each lesson's `intro` block, so step counts are unchanged and no lesson gained an explanation step.
  - script-basics: 6 cards. numbers: 3. letter-families: 11 (shape families plus place-of-articulation diagrams for ح خ ع غ ق and the emphatics). special-forms: 5. vowels: 5. sun-moon: 4. reading-practice: 5 (audience-specific false-friend / drift / English-loan cards). survival-phrases: 2 (MSA vs Gulf, greeting and reply).
  - tr and en are written separately for their audiences.
- **Docs:** DESIGN.md §6.3 (component and token map) and AGENTS.md (layout, content rule).

### Coordinator — Prettier
- Added Prettier 3 with `prettier-plugin-tailwindcss` (class sorting): `.prettierrc.json` (120 columns, double quotes, semicolons, trailing commas), `.prettierignore`, scripts `format` / `format:check`; `pnpm check` now includes the format check.
- Formatted all TypeScript, JavaScript, CSS and config files. Not formatted: script-generated data (`src/content`, `public/locales`, stroke plans), shadcn-generated `src/components/ui`, and Markdown.

### Coordinator — Codebase cleanup
- **Dead code removed:** unused files (`hooks/use-speech.ts`, `activities/shell/pending-activity.tsx`, shadcn `breadcrumb`, `navigation-menu`, `scroll-area`), unused helpers (`requireWord`, `hasClips`, `itemStage`/`ItemStage`, `summariseDots`/`isDotLike`, `containsArabic`/`isArabicChar`, `renderShaped`, `isConnectingCluster`, three unused store selectors, `MainNavKey`) and five unused translation keys. Module-internal constants and helpers are no longer exported.
- **Layout:** `CURRICULUM`, `DESIGN`, `LEARNING-STRATEGY` and `PLAN` moved to `docs/`; research reports and notes to `docs/research/`; `CHANGELOGS.md` → `CHANGELOG.md`. All links and code comments updated; AGENTS.md §4 now matches the real tree.
- **Hygiene:** stale "OWNER: … agent" headers removed; theme colour moved to `config/site.ts`; `.editorconfig` added; `package.json` gains description, author, repository, homepage and `engines` (Node ≥ 20.9); README rewritten.

### Coordinator — Footer social links
- X (x.com/cbsofyalioglu) and GitHub (github.com/canburaks/learnarabic) icon links centred under the footer credit; inline brand SVGs in `components/common/brand-icons.tsx` (lucide has no brand icons), URLs in `config/site.ts`, accessible labels in `common.footer.social` (tr + en).

### Coordinator — Phase 7: location-neutral content
- **Why:** the course was written around relocating to Abu Dhabi; it should serve any learner of the Arabic script.
- Home eyebrow, meta description, footer, curriculum and all section/word/phrase copy (tr + en) no longer mention Abu Dhabi, the UAE, Dubai, AED, +971, UAE emergency numbers, plates or landmarks; examples are drawn from the wider Arab world. Gulf Arabic stays as the spoken example (MSA vs Gulf badges unchanged); learner notes now say Gulf forms vary by country instead of citing Dubai/Abu Dhabi data.
- Data: `WordTag.Uae` removed; tip variant `uae` → `everyday` (compass icon, "In everyday life" / "Günlük hayatta"); words أبوظبي, دبي, الشارقة, الإمارات removed (r-, alphabet) and replaced in lessons by مدينة, صيدلية and the new الأرض; العين now means "the eye; the spring". Lesson `abu-dhabi-signs` → `street-signs`; progress store v3 renames saved lesson/activity keys. The prices lesson teaches several currency names (dirham, riyal, dinar, pound).
- Docs: README, AGENTS, CURRICULUM, LEARNING-STRATEGY and PLAN (Phase 7) updated.

### Coordinator + Agents A–D — Phase 6: two audiences (Turkish and English speakers)
- **Why:** the English locale was a translation of a course written for Turkish speakers. Each locale is now its own audience: `tr` = Turkish speakers, `en` = English speakers living in or moving to the UAE (LEARNING-STRATEGY P6a/P6b, CURRICULUM §2.6b, AGENTS §5).
- **Contract (Coordinator):** `audiences?: Locale[]` on lessons, blocks and phrases; curriculum loaders take a locale and `getStaticPaths` builds only the lessons an audience sees; renames `turkishHint` → `bridgeHint`, tip variant `turkish` → `bridge` (label per locale), `Loan.turkish` → `word`, `FalseFriend.turkish` → `lookalike` (+ `lookalikeMeaning`); `audience` on loans and false friends, `soundGroups` per audience; `WordTag.EnglishCognate` (cognate badge only for the matching audience); `useAudience()` hook. Today queue, smart review, practice, listen pools and lesson counts filter by audience, so tr progress never surfaces tr-only items on /en. Validator: audience-aware key parity (optional fields may differ), audience subsets, a block for every audience, bridge activities and limited phrases only in matching blocks.
- **Turkish (unchanged text, now gated):** 32 Turkish tips, the `turkish-cognates` and `false-friends` lessons, the `quiz-loans` blocks and the "I'm from Turkey" phrase are `tr` only.
- **English content:** letters (bridgeHint for English speakers, genuine anchors only: th-sounds, loch-kh, flap-r; English words of Arabic origin in `hiddenIn`), diacritics (standard English names), contrasts (Agent A); 38 English words in Arabic letters (new `international` collection) in a shared lesson *Words you already know* (tr + en), 33 English loans with English sound groups, 5 meaning-drift false friends, en-only lessons *English words from Arabic* and *Words that drifted* (Agent B); seven sections rewritten for English speakers with 24 en-only bridge tips (vowel glide, schwa, shadda, h/ḥ, k/q …) and en minimal-pair selection without zay/dhal drills (Agent C); word notes, phrases, numbers, tagline, footer and UI copy (Agent D); en loan quizzes in 11 letter-family lessons and "I'm from the UK" for English learners (Coordinator). The locale switcher sends learners from an audience-only lesson to its section page in the other locale (`pageLocales` page prop) instead of a 404.

### Coordinator — Site icon
- New icon set: the Amiri ح (first letter of حرف) in desert-paper cream on a Gulf-teal tile with a gold writing line and a faint mashrabiya lattice; favicon sizes use a larger letter without the line. `public/icon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`, linked in `_document.tsx` with `theme-color`. Generated by `scripts/brand/icon.mjs` (glyph from the font, colours from the OKLCH tokens).

### Coordinator — Footer credit
- Centred footer link "Crafted with ❤️ by Can Burak Sofyalıoğlu" (same English text in tr and en, `common:footer.credit`) to https://webmeister.org; URL kept in `config/site.ts → SiteLinks`.

## 2026-12-10

### Coordinator — Phase 5: fine-grained handwriting animations
- **Stroke data** for all 100 core letter forms (`src/content/strokes/<family>.json`): monoline centrelines in the glyph frame, stroke kind (body/dot/mark), delayed strokes (ط/ظ stem, joined ك top), per-form source (`mastering-arabic-script`, `general-rule`, `authored`) and `reviewStatus: unreviewed`. Types in `types/content.ts`, loader `lib/content/strokes.ts`, geometry `lib/glyph/stroke-path.ts`.
- **Authoring tools** `scripts/strokes/` (dev only): skeletonises the Amiri glyph, traces waypoint plans along the skeleton, adds dots (merged dot clusters split), renders check sheets, prints the generated narration. Four family batches authored in parallel and checked on contact sheets.
- **StrokePlayer** (`features/strokes/`): a pen draws each stroke at constant speed, rises between strokes (shadow separates, travels without ink, lands on the next numbered start), hand mass shows what the hand covers; play/pause, restart, previous/next stroke, 0.5×/1×, scrub, right/left hand (persisted `handedness` setting), model-letter toggle; numbered starts + arrows in the overview; reduced motion = static step mode; screen readers hear one announcement per stroke. Per-stroke "how to move the pen" text is generated from geometry (start zone, directions, clockwise/anticlockwise loops, retraces) in tr/en.
- **PenHoldGuide**: side view (fingers 2–3 cm up, light pressure), tripod contact points, tips on grip, pen height, light even pressure, lifting after non-joiners, quick dots (dash/caret in fast writing), right-hand smudging vs left-hand wrist position; evidence note (grip studies are Latin-script; qalam not covered).
- **Wiring**: letter page "How to write it" section (full player + guide), letter panels/spotlights and forms-table preview use the pen animation, lesson glyph-trace blocks show the full player with a pen-hold accordion. Validator: stroke checks (dot count, path inside the outline, missing core forms warn → strict gate).
- AGENTS.md gotcha and layout updated; PLAN Phase 5 + owner-blocked teacher review of stroke data.

### Coordinator — Phase 4: learning strategy v3 (whole site rebuilt around the research)
- **Strategy & plan**: new **LEARNING-STRATEGY.md** (re-evaluation of v2, 7 pillars, can-do milestones, variety policy, open owner decisions); **CURRICULUM.md v3** (12 principles; §2.6 no false Turkish anchors for ض ط ظ ص ع ح خ غ ق; review, feedback, listening and variety principles; updated path); PLAN.md Phase 4 with ownership per agent. AGENTS.md reading order starts with the strategy.
- **Spaced retrieval** (`lib/progress/scheduler.ts`, `days.ts`, `streak.ts`, `review-queue.ts`): intervals 1-3-7-16-35-75-150 days, credit once per local day, wrong answer → one step back + due in 10 min, "learned" = 3 correct on ≥ 2 days; progress store v2 with a persist migration from Leitner boxes (due dates staggered). Adaptive picking and smart review use strength + due-ness.
- **/today** (new main nav entry; home CTA for returning learners): due reviews first (most overdue, deduped, capped at 20, interleaved activities), then the next lesson; learned/learning/due counts, forgiving streak (1 grace day, weekly goal 4), can-do milestones. Lesson recap says what entered the review queue. **Progress v3**: due banner, streak, milestones, per-kind stage table; mastery tiles = strength.
- **Audio layer** (`useAudio`, `content/audio.json` manifest): bundled clip → Web Speech with voice rotation/rate jitter → hidden; `SpeakButton` and listen-pick on it.
- **Contracts**: letter `dots` + `lookalikes` for all 37 letters, `getConfusableLetters`, `describeLetterDifference`; types/loaders/validator for minimal pairs, Turkish loans (sound groups), false friends, `Word.signEn`; namespaces `feedback`, `contrasts`, `false-friends`, `review`. Validator: dots/lookalikes, articulation required for the hard nine (strict), bridges checks, duplicate phrase meanings (ambiguous answer choices).
- **Integration fixes**: sign-read never offers a synonym with the same English sign line as a distractor (مخرج/خروج); `abghi-hadha` meaning made distinct from `aba-hadha`; letter-compare dot chips read `letter.dots` instead of guessing from the outline (ض showed "No dots"); jīm "Gulf y" note made optional, per the variety policy; Turkish orthography (Türkçede, not Türkçe'de).
- Verified: `validate:strict`, typecheck, lint, `pnpm build` green; browser QA tr/en at 375 px (new activities, Gulf lesson, letter sound panel, review loop across a simulated second day).

### Agent C — New activities
- `minimal-pair` (voice-rotated audio; honest "sound-knowledge check" fallback without audio), `write-recall` (blank TracePad → reveal model + coverage → self-rating), `reverse-loan` (Turkish word → hidden Arabic letter, lures from the Turkish sound group), `false-friend`, `sign-read` (unvoweled sign → meaning, reveals voweled form + English sign line; separate `unvoweled` mastery). Practice hub entries; smart review covers contrasts, loans, false friends and unvoweled words.

### Agent F — Feedback & blocks
- Elaborated feedback in all 11 existing activities (chosen vs correct + the named difference: dots, skeleton, joining, position rule, sun/moon assimilation, vowel mark, digit system, register) via shared `activities/shared/explain/*`. Look-alike lures (`getConfusableLetters`) and interleaving in `pickSequence`. listen-pick on `useAudio`. Letter sound panel (articulation, hidden-in Turkish words, dots) on spotlights and letter pages.

### Agent A — Alphabet content
- `articulation` for the hard nine (+ ث ذ ء), `turkishHint` rewritten without false anchors, `hiddenIn` for 28 letters; 16 minimal-pair sets (12 letter contrasts, length a/i/u, gemination); 39 Turkish loans with sound groups; every letter-family lesson gains write-recall, reverse-loan where loans exist and minimal-pair drills; short/long drill in first-vowels; write-recall in special-forms.

### Agent B — Reading content
- 15 false friends (+ plurals used as singulars); new lessons `false-friends` and `signs-without-vowels`; sign-read steps in signs/places/food; `signEn` on 64 words; length + gemination drills in vowels; new first survival lesson `gulf-sounds`; 10 verified Gulf phrases (أبا, وين, شو, الحين, وايد, شعلومك…) marked Dubai-sourced pending Abu Dhabi review, placed beside their MSA counterparts; both digit systems explicit.
- Flagged for the owner: existing Gulf rows without a research source (`marhabtayn`, `mashkur`, `dughri`, `ala-tul`, `bas-ashuf`, `mumkin-tiid`, `mumkin-khasm`, `ma-fi-mushkila`, `shakhbarak`).

### Coordinator — Research: Arabic learning and teaching methods
- **reports/Arabic learning and teaching methods.md** (new): evidence review of how to learn/teach the Arabic script and survival Arabic to adult Turkish speakers in Abu Dhabi, synthesised from 8 research tracks (script acquisition, diglossia & Abu Dhabi, Turkish learners, learning science + gaps, pronunciation & audio tech, apps & benchmarks, Gulf/Emirati verification). Includes design-vs-evidence conflicts (70% gate vs item-level mastery, §2.6 Turkish-sound anchoring, optional single-voice audio, `phrases.json` register labels, no vowel-fading stage), prioritised recommendations and an open-questions list. Source notes in `research_notes/Arabic learning and teaching methods/`.
- **phrases.json register fix** (from the research's Gulf verification): `naam`, `uridu-hadha`, `uridu-qahwa` and the four `ayna-*` phrases re-tagged `both` → `msa` (أريد / أين / نعم are Standard; verified Gulf forms are أبا / وين). Emergency-lesson intro (tr + en) no longer claims every phrase is "both". Gulf alternatives not added yet — they need native-speaker review.
- `.claude/agents/arabic-researcher.md` (new): Sonnet-pinned research agent definition for future research sessions.

### Coordinator — Repository
- Initialised git (`main`) and published to GitHub; replaced the create-next-app README with a project README; `.gitignore` now also ignores `.claude/settings.local.json`.

## 2026-12-05

### Coordinator — Phase 3: curriculum for comprehension
- **CURRICULUM.md** (new): audit of v1, eight teaching principles (one goal per lesson, ≤ 3 new letters, example before rule, learn → check → practise, vowels from day one, Turkish terms first, goals + recap, never block), lesson anatomy and the recommended learning path. Linked from AGENTS.md.
- **Step-by-step lesson player** (`features/lesson/player/*`, `lesson-view.tsx`): goals card, one block per step (tips ride along), every activity its own step with "Skip for now", segmented clickable progress, recap step with skipped-exercise jump buttons and automatic completion. Visited steps stay mounted so activity state survives Back. Replaces the long `whileInView` scroll.
- **Schema**: `minutes` removed from section JSON — durations are computed from blocks (`estimateLessonMinutes`, `BLOCK_MINUTES` in `config/learning.ts`); `SectionMeta.recommendedAfter` soft prerequisites; validator requires `goals` (2–3 lines) and `recap` for every lesson and checks `recommendedAfter` ids.
- **Path hints**: `SectionPathHint` on section cards and section pages (start here / recommended after / start any time); home hero button is now "Start the first lesson" or "Continue where you left off" (`useNextLesson`).
- Section titles/descriptions: vowels → "Vowel marks in depth", script basics mentions the first vowel marks, numbers and phrases describe their new lessons.
- **Fix**: wrong answers crashed every multiple-choice activity and find-letter ("Only two keyframes currently supported with spring") — new `Shake` motion token runs the shake as a tween via a per-property transition.
- **Fix**: activity keyboard shortcuts (number keys, Enter) listened on `window`, so every mounted activity reacted at once — in the old long scroll one key press answered all activities on the page. `ActivityActiveContext` now limits shortcuts to the visible step; focus moves into the new step after Continue so Enter cannot hit "Skip for now".
- **Fix**: `diacritic-match` decoys came from every mark (tanwin appeared in the first-vowels lesson); decoys now come from the lesson's own letters × marks, widening only when too few.

### Agent A — Alphabet sections reworked
- script-basics: new `first-vowels` (üstün, esre, ötre on ب ت ن + diacritic-match); lesson 1 ends on find-letter instead of word-builder; `four-forms` concrete-first on ب; `first-words` uses the vowel marks and only taught letters.
- letter-families split to ≤ 3 new letters: `dal-dhal`, `ra-zay-waw`, `sin-shin`, `sad-dad`, `tta-zza`, `ayn-ghayn`, `fa-qaf`, `kaf-lam` (old ids removed). special-forms: `hamza-and-seats` (ء أ إ) + new `hamza-on-waw-ya` (ؤ ئ).
- Every lesson: goals + recap (tr/en), interleaved activities, ≤ 12 blocks, Turkish-first terms ("rasm" dropped).

### Agent B — Reading sections reworked
- Every lesson in vowels, sun-moon, numbers, reading-practice, survival-phrases: goals + recap (tr/en), interleaved activities, Turkish-first titles (üstün/esre/ötre, cezm).
- `vowels/short-vowels` rewritten as a deepening lesson (thick-letter vowel colour, syllable drill, guessing unvowelled text); new word `r-kataba`.
- Splits: `numbers/prices-and-phones` → + `phones-and-plates`; `survival-phrases/shopping-and-taxi` → + `at-the-restaurant`. Phrases intro says the section can be started on day one.

## 2026-12-04

### Coordinator — Phase 2 integration & QA
- `PromptCard` gained a `label` prop rendered in normal flow; diacritic-match, number-match, phrase-match and listen-pick use it instead of an absolutely positioned caption that tall harakat (e.g. the fatha on ضَ) overlapped.
- `sun-moon-sort`: while answering, the prompt shows the bare spelling and hides audio + transliteration — the shadda, "en-nûr"-style transliteration and speech all revealed the answer.
- `ShapedWord`: clusters are grouped per word inside `nowrap` spans, so lines break only between words (large scales wrapped mid-word before).
- `globals.css`: added the custom state variants radix-nova components expect (`data-open`, `data-closed`, `data-checked`, `data-unchecked`, `data-active`, `data-popup-open`, `data-horizontal`, `data-vertical`) — Tabs/Accordion/Toggle layouts were unstyled without them.
- `globals.css` + `ArabicText`: new `text-arabic-giant` size (13rem) for the home showcase; `cn()` now uses `extendTailwindMerge` so `text-arabic-*` sizes are not dropped when combined with form colours.
- `MixedText` (`components/arabic/mixed-text.tsx`): Arabic runs inside Turkish/English prose get `lang="ar" dir="rtl"` isolation.
- Activities generate questions only after hydration (`useActivitySession` exposes `isReady`, `selectedAnswer`; `ActivitySkeleton` meanwhile) — fixes SSR hydration mismatches from random questions.
- Build: `tsconfig.check.json` (typecheck) and `tsconfig.build.json` (`typescript.tsconfigPath`) avoid duplicate `.next/dev` vs `.next/types` declarations; `fallbackLng: false` keeps page data under 128 kB (en pages were shipping the tr fallback); localized `src/pages/500.tsx` fixes `NO_I18NEXT_INSTANCE` during prerender.
- DESIGN.md: documented the state variants (§6.1), the `PromptCard` `label` rule and per-word wrapping.
- QA: `pnpm check`, `pnpm validate:strict` (37 letters, 327 words, 39 lessons) and `pnpm build` (204 pages) green; all 11 activities exercised in the browser; Amiri + Noto Naskh connected forms checked; progress persistence, smart review and 375px layouts (home, lesson, activity, explorer) verified.

### Agent D — Explorer, blocks & glyphs
- `GlyphStroke` (opentype.js outline → stroke-draw → fill, replay, loading fallback, "shape, not stroke order" label) and `TracePad` (pointer drawing over a guide glyph; coverage + overshoot scoring on a sample grid; undo/clear/check/hint). Shared geometry in `lib/glyph/outline-geometry.ts`.
- Lesson blocks: `letter-spotlight`, `letter-compare`, `forms-table`, `word-anatomy`, `joining-demo`, `glyph-trace`, `diacritic-spotlight`, `number-grid`, `phrase-list`, `word-list` (placeholder block removed).
- Alphabet explorer `/alphabet` (grid, family / non-connector / sun-moon filters, "show all in form X") and letter pages `/alphabet/[letterId]` (glyph animation, forms, examples in words, family, prev/next). `alphabet` locale (tr + en).

### Agent C — Activities & practice
- Ten new activities on the shared shell: `letter-recognize`, `find-letter`, `word-builder`, `position-predict`, `diacritic-match`, `sun-moon-sort`, `number-match`, `phrase-match`, `listen-pick` (transliteration fallback without an Arabic voice), `trace` (wraps `TracePad`).
- Adaptive picking via `masteryWeight`, similar-first distractors via `pickDistractors`, difficulty levels.
- Practice hub `/practice` (smart review of the weakest items) and `/practice/[activityType]` (configurable letter sets, rounds, difficulty). `activities` + `practice` locales (tr + en).

### Agent B — Reading content
- `diacritics.json` (13), `numbers.json` (33, Eastern digits), `phrases.json` (92, 8 categories, MSA/Gulf register, reply pairs), `words/reading.json` (150 words, `r-` ids) + locales.
- Sections `vowels` (5), `sun-moon` (4), `numbers` (4), `reading-practice` (4), `survival-phrases` (5).
- Flagged for native-speaker review: Gulf spellings (شلونك، شخبارك، وايد، أبغي), register tags, hand-vowelled numbers 11–19.

### Agent A — Alphabet content
- `letters` locale for all 37 letters (sound, Turkish hint, tip, mnemonic; tr + en) and validator-clean `examples` for every core letter × position, Turkish cognates preferred.
- `words/alphabet.json` (177 words) + locale; sections `script-basics` (5), `letter-families` (8), `special-forms` (4).
- Flagged for native-speaker review: vowelling of حُمُّص / أَرُزّ, rare example words (حِفَاظ، أَخْذ، مَلْجَأ، أَئِمَّة), etymology notes.

### Coordinator — Phase 0 foundation
- Scaffolded Next.js 16 (Pages Router, TypeScript, Tailwind v4 via Turbopack loader, ESLint) with pnpm.
- Added next-i18next v16 (`next-i18next/pages`), locales `tr` (default) + `en`, `loadTranslations` helper.
- Initialised shadcn/ui (radix-nova) and added base components; components import `cn` from `@/lib/utils`.
- Design system: OKLCH tokens, positional-form colour code, section accents, Arabic type scale, dark mode, motion tokens (`DESIGN.md`, `globals.css`, `config/motion.ts`).
- Content contract (`src/types/content.ts`) and typed loaders; `letters.json` generated from Unicode data (37 letters incl. hamza seats, ة, ى, لا).
- Arabic shaping engine (`lib/arabic/shaping.ts`): joining-based positional forms, ZWJ rendering, lam-alif clusters, presentation-form lookup.
- Zustand stores: settings (harakat, transliteration, colours, font, scale, sound) and progress (Leitner mastery, activities, lessons, study days) with SSR-safe hydration.
- App shell (header, mobile nav, locale switcher, theme toggle, settings sheet, footer, 404) and pages: home with animated forms showcase, `/learn`, section and lesson pages, `/progress`.
- Lesson renderer with block/activity registries; activity shell + adaptive question picking; reference activity `form-identify`; blocks `intro`, `tip`.
- Glyph outline loader (opentype.js + Amiri WOFF) and `GlyphStroke`/`TracePad` placeholders.
- Content validator (`pnpm validate:content`) checking locale parity, example-word positions, ids and vowel stripping.
- Docs: AGENTS.md, PLAN.md, DESIGN.md, CHANGELOG.md.
