# Harf Harf

**Learn to read and write the Arabic script, letter by letter.**

Harf Harf is an interactive course for complete beginners. It teaches every Arabic letter in its
four positional forms, then builds up to vowel marks, sun and moon letters, numbers, real-world
reading and everyday phrases. The course is written separately for two audiences: **Turkish
speakers** (default) and **English speakers**, each with its own sound hints, loanword bridges and
notes rather than a translation of the other.

Source: [github.com/canburaks/learnarabic](https://github.com/canburaks/learnarabic)

## Features

- **8 sections, 51 lessons per language**, each played step by step: goals → explanation → practice → recap
- **16 activity types** (form recognition, find-the-letter, word builder, minimal pairs,
  listening, sign reading, tracing, writing from memory …) with adaptive item selection
- **Spaced review**: a *Today* page brings back every learned item just before it is forgotten
- **Handwriting**: pen-stroke animations with stroke order, pen-hold guide and a trace pad
- **Letter explorer** for all 37 letters and forms, with articulation notes and example words
- **Two audiences**: Turkish (`/`) and English (`/en`); audience-specific lessons and tips
- **MSA and Gulf Arabic** marked side by side for spoken phrases
- No account needed: progress and settings stay in your browser

## Getting started

Requires Node.js ≥ 20.9 and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev            # http://localhost:3000  (English: http://localhost:3000/en)
```

| Script | Purpose |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | Production build (static generation) |
| `pnpm start` | Serve the production build |
| `pnpm typecheck` | TypeScript, strict |
| `pnpm lint` | ESLint |
| `pnpm format` | Format with Prettier (`pnpm format:check` to verify) |
| `pnpm validate:content` | Validate content JSON and translations |
| `pnpm validate:strict` | Same, with warnings as errors (release gate) |
| `pnpm check` | Typecheck + lint + format check + content validation |

## Tech stack

Next.js 16 (Pages Router, SSG) · TypeScript · next-i18next · shadcn/ui on Radix · Tailwind CSS v4 ·
Zustand · motion · opentype.js (glyph outlines) · Amiri and Noto Naskh Arabic fonts.

## Project structure

```
src/
  content/      language-neutral course data (letters, words, sections, strokes) as JSON
  features/     one folder per feature: lessons, activities, alphabet, review, practice …
  components/   shared UI (shadcn/ui, Arabic text primitives, layout)
  lib/          Arabic shaping engine, content loaders, glyph geometry, spaced-review scheduler
  config/       constants and enums — no magic strings elsewhere
  types/        the content contract (content.ts)
public/locales/ every human-readable string, per locale and namespace
scripts/        content validator, stroke-order pipeline, icon generator
docs/           curriculum, design, learning strategy, plan, research
```

All text lives in `public/locales/{tr,en}`; course data in `src/content` is language-neutral and
checked by `pnpm validate:content`.

## Documentation

- [AGENTS.md](AGENTS.md) — architecture, content model and coding conventions (start here)
- [docs/LEARNING-STRATEGY.md](docs/LEARNING-STRATEGY.md) — the evidence-based method
- [docs/CURRICULUM.md](docs/CURRICULUM.md) — how lessons teach and why
- [docs/DESIGN.md](docs/DESIGN.md) — visual system
- [docs/PLAN.md](docs/PLAN.md) — what is done and what is left
- [docs/research/](docs/research/) — research reports and notes behind the course
- [CHANGELOG.md](CHANGELOG.md) — change history

## Author

Crafted by [Can Burak Sofyalıoğlu](https://webmeister.org) · [@cbsofyalioglu](https://x.com/cbsofyalioglu)
