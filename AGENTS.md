# AGENTS.md — Harf Harf (Arabic script course)

Read this file first. Then read **[LEARNING-STRATEGY.md](LEARNING-STRATEGY.md)** (the
evidence-based method: spaced review, feedback, listening, Turkish bridges, variety policy),
**[PLAN.md](PLAN.md)** (what is done / what is left, with checkboxes),
**[CURRICULUM.md](CURRICULUM.md)** (how lessons teach — principles every lesson must follow) and
**[DESIGN.md](DESIGN.md)** (visual system). Record every change in
**[CHANGELOGS.md](CHANGELOGS.md)**.

## 1. What this app is

An interactive website that teaches the **Arabic script** to **Turkish speakers** (primary
audience: someone relocating to Abu Dhabi). Focus: each letter, its **four positional forms**
(isolated / initial / medial / final), recognising forms inside real words, writing them, then
vowels, sun/moon letters, numbers, reading practice and survival phrases (MSA vs Gulf marked).

The course is split into **independent sections** (`src/content/curriculum.json`); each section
has lessons made of **blocks** (explanations, letter spotlights, animations, activities).
Progress and settings are stored in the browser (Zustand + localStorage).

## 2. Stack

| Concern | Choice |
|---|---|
| Framework | **Next.js 16, Pages Router** (`src/pages`), TypeScript strict, static generation (SSG) |
| i18n | **next-i18next v16** — Pages API from `next-i18next/pages`; `serverSideTranslations` from `next-i18next/pages/serverSideTranslations`. Locales **tr (default)**, **en**. Files in `public/locales/{lng}/{ns}.json` |
| UI | **shadcn/ui** (radix-nova) in `src/components/ui`, Tailwind CSS v4 (Turbopack loader, no PostCSS file) |
| State | **Zustand v5** with `persist` (`skipHydration` + `StoreHydrator`) |
| Motion | `motion` (`motion/react`) |
| Arabic fonts | Amiri, Noto Naskh Arabic (@fontsource); Amiri WOFF in `public/fonts` for opentype.js glyph outlines |
| Audio | Web Speech API (`useSpeech`) — hidden automatically when no Arabic voice exists |
| Package manager | **pnpm** |

> Next.js 16 differs from older versions. Check `node_modules/next/dist/docs/pages/` before
> using an API you are unsure about.

## 3. Commands

```bash
pnpm dev                 # dev server (http://localhost:3000, /en/... for English)
pnpm build               # production build (SSG) — must pass before a task is "done"
pnpm typecheck           # tsc --noEmit
pnpm lint                # eslint
pnpm validate:content    # content/locale validator (warnings allowed)
pnpm validate:strict     # same, warnings become errors (release gate)
pnpm check               # typecheck + lint + validate:content
```

## 4. Repository layout

```
next-i18next.config.js        # CommonJS (required by next-i18next); locales mirrored in src/config/i18n.ts
next.config.ts                # i18n routing + Tailwind Turbopack loader
public/
  locales/{tr,en}/<ns>.json   # ALL human-readable text
  fonts/amiri-arabic-*.woff   # glyph outlines for animations (WOFF, not WOFF2)
scripts/validate-content.ts   # content validator
src/
  config/        i18n.ts (Locale, Namespace, sectionNamespace, LEARNING_NAMESPACES), routes.ts,
                 motion.ts, learning.ts, navigation.ts  ← constants/enums, no magic strings elsewhere
  types/content.ts            # THE content contract (enums + interfaces). Read it.
  content/                    # language-neutral JSON data
    letters.json              # 37 letters; `forms` GENERATED from Unicode — never hand-edit forms
    words/<collection>.json   # vocabulary (ids global across collections)
    diacritics.json numbers.json phrases.json
    curriculum.json           # section index (order, icon, level, accent)
    sections/<sectionId>.json # lessons + blocks of one section
    home/showcase.json
  lib/
    arabic/      unicode.ts (ZWJ, marks, stripDiacritics), shaping.ts (joining engine)
    content/     letters.ts words.ts glossary.ts curriculum.ts (typed loaders)
    glyph/       glyph-path.ts (opentype.js font loading + SVG outlines), stroke-path.ts (centreline sampling)
    i18n/        translations.ts (loadTranslations for getStaticProps)
    progress/    item-keys.ts
    icons.ts accents.ts utils.ts
  stores/        settings-store.ts progress-store.ts storage-keys.ts
  hooks/         use-hydrated.ts use-speech.ts
  components/
    ui/          shadcn (generated; edit only to fix imports/tokens)
    arabic/      ArabicText, LetterForm, SpeakButton, form-color
    layout/      SiteLayout, SiteHeader, MainNav, MobileNav, LocaleSwitcher, ThemeToggle,
                 SettingsSheet, PageHead, PageContainer/PageHeading, SiteFooter
    providers/   AppProviders, StoreHydrator, SettingsEffects
    common/      DynamicIcon
  features/      one folder per feature (micro-folders inside)
    home/  curriculum/  lesson/  progress/
    lesson-blocks/   types.ts, registry.ts, use-block-text.ts, block-frame.tsx, blocks/*
    activities/      types.ts, registry.ts, shell/*, generators/*, <activity>/{generate.ts,*-activity.tsx}
    glyph/           GlyphStroke (animated outline, fallback), TracePad (draw over guide)
    strokes/         StrokePlayer (pen animation of each stroke), PenHoldGuide, timeline, narration
    alphabet/        letter explorer (grid + detail)
    review/          Today page: review queue (due first) + next lesson
    practice/        practice hub
  pages/         _app, _document, index, 404, learn/…, alphabet/…, practice/…, progress
```

## 5. Content model (most important rules)

- **Language-neutral data** (Arabic text, ids, codepoints, joining) → `src/content/**/*.json`.
- **Every human-readable string** → `public/locales/{tr,en}/<namespace>.json`, keyed by content id.
  Turkish is primary; English must have the **identical key set** (validator enforces).
- Namespaces are enumerated in `src/config/i18n.ts → Namespace`. Section text lives in
  `section-<sectionId>` (use `sectionNamespace(id)`):
  ```jsonc
  { "lessons": { "<lessonId>": { "title": "", "summary": "",
      "goals": "line 1\nline 2", "recap": "",
      "blocks": { "<blockId>": { "title": "?", "body": "?" } } } } }
  ```
  `goals` (2–3 can-do lines) and `recap` are required for every lesson (CURRICULUM.md §5).
  Lesson duration is **computed** from its blocks (`estimateLessonMinutes`, weights in
  `config/learning.ts → BLOCK_MINUTES`) — there is no `minutes` field in section JSON.
  Sections may declare `recommendedAfter` (soft hint, never a lock).
  `body` supports paragraphs separated by a blank line (`\n\n`). Intro blocks need title or body;
  tip blocks need body.
- Locale shapes per namespace:
  - `letters`: `{ <id>: { name, sound, turkishHint, tip, mnemonic? } }`
  - `words-<collection>`: `{ <id>: { meaning, translit, note? } }` (tr translit uses Turkish orthography: c, ç, ş, â…)
  - `diacritics`: `{ <id>: { name, description, turkishHint? } }`
  - `numbers`: `{ <id>: { name, note? } }`
  - `phrases`: `{ <id>: { meaning, translit, usage? } }`
  - `curriculum`: section titles/descriptions (`sections.<id>.title|description`)
- Lesson block / activity types and params: `src/types/content.ts` (`BlockType`, `ActivityType`,
  `BlockParamsMap`, `ActivityParamsMap`). The validator checks every referenced id exists.
- `Word.voweled` must strip (remove harakat) to exactly `Word.ar`.
- Letter `examples[position]` must be a word where the shaping engine finds that letter in that
  position — e.g. ب in كتاب is **isolated** (alif never connects forward). Run the validator.
- Adding a word collection / section: add JSON file + import it in `lib/content/words.ts` or
  `lib/content/curriculum.ts` + namespace in `config/i18n.ts` (coordinate — shared files).

## 6. Coding conventions

- **No hard-coded UI strings.** Use `t()` with keys; use enums/consts (`Namespace`, `Routes`,
  `BlockType`, `ActivityType`, `LetterPosition`, motion/learning tokens). Arabic content strings
  come from JSON, never from TSX.
- Arabic is rendered only through `ArabicText` / `LetterForm` (correct `lang`/`dir`/font).
- Use shadcn/ui components for buttons, dialogs, sheets, tabs, tooltips, progress, switches,
  toggle groups, etc. Add new ones with `pnpm dlx shadcn@latest add <name> -y < /dev/null`
  (then replace `from "cn"` with `from "@/lib/utils"` if it appears).
- Styling: Tailwind utilities from tokens in `globals.css` only (no hex/oklch literals in TSX).
- Naming: files `kebab-case.tsx`; **named exports** for components (pages are the only default
  exports); booleans start with `is/has/should/does/can`.
- Components small, composed; minimal props; feature folders under `src/features/<feature>/`.
- Pages: `getStaticProps` + `loadTranslations(locale, [namespaces])`; dynamic routes use
  `getStaticPaths` over `LOCALES` with `fallback: false`. Pages that render lesson blocks or
  activities load `LEARNING_NAMESPACES`.
- Persisted state is read only after `useHydrated()` is true (avoid SSR mismatches).
- Activities: generator (`generate.ts`, pure) + component using `useActivitySession` +
  `ActivityShell` + `ChoiceGrid` when multiple-choice. Reference: `features/activities/form-identify/`.
  Record mastery via `session.submit(isCorrect, answerId)`; mastery keys via `itemKey()`.
  Pick items with `masteryWeight` (adaptive) and distractors with `pickDistractors` (similar first).

## 7. Working as one of several agents

- Each agent owns specific paths (see PLAN.md → "Ownership"). Do not edit files you do not own.
  **Shared files** — `package.json`, lockfile, `src/types/content.ts`, `src/config/*`, `src/stores/*`,
  `src/lib/arabic/*`, `src/lib/content/*`, `src/pages/_app.tsx`, `globals.css`, `components.json` —
  are changed only by the coordinator. Need a change? Describe it in your final report.
- Do **not** run `pnpm build` or `pnpm dev` (shared `.next/`); the coordinator builds. Do run
  `pnpm typecheck`, `pnpm lint`, `pnpm validate:content`.
- When you finish a task: tick its checkbox in PLAN.md and add a CHANGELOGS.md entry
  (newest first, under today's date, prefixed with your agent role).

## 8. Gotchas

- `next-i18next.config.js` must stay CommonJS.
- opentype.js cannot parse WOFF2 and does not shape Arabic in GSUB-heavy fonts — always pass a
  presentation-form character (`presentationChar`) to `getGlyphOutline`.
- Stroke order lives in `src/content/strokes/` (typical everyday order, `reviewStatus: unreviewed`); the player must keep its honesty note and per-form source. Never hand-edit those JSON files: edit `scripts/strokes/plans/` and run `scripts/strokes/plan.mjs` (see scripts/strokes/README.md). `GlyphStroke` (outline) is only a fallback for forms without stroke data and is not stroke order.
- Speech synthesis Arabic voices are often missing — `SpeakButton` hides itself; never depend
  on audio for an activity to be completable (`listen-pick` must fall back to transliteration).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
