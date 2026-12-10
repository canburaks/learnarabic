# Harf Harf — Arabic script for Turkish speakers

An interactive course that teaches the Arabic script to Turkish speakers (built with someone
relocating to Abu Dhabi in mind): every letter in its four positional forms, vowel marks,
sun/moon letters, numbers, reading practice and everyday phrases (MSA and Gulf marked).

- 8 independent sections, 47 lessons played step by step (goals → explain → practise → recap)
- 11 adaptive activities, letter explorer with outline animations and a trace pad
- Turkish (default) and English, progress and settings saved in the browser

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000 (English: /en)
```

Checks: `pnpm check` (typecheck + lint + content validation), `pnpm validate:strict`, `pnpm build`.

## Docs

- [AGENTS.md](AGENTS.md) — stack, layout, content model, conventions
- [CURRICULUM.md](CURRICULUM.md) — how the lessons teach and why
- [DESIGN.md](DESIGN.md) — visual system
- [PLAN.md](PLAN.md) — what is done and what is left
- [CHANGELOGS.md](CHANGELOGS.md) — change history

Stack: Next.js 16 (Pages Router), next-i18next, shadcn/ui, Tailwind CSS v4, Zustand, motion.
