# DESIGN.md — Harf Harf visual system

The **single source of truth for style is `src/styles/globals.css`**. Motion timings live in
`src/config/motion.ts`. This document explains both; when either changes, update this file
in the same change (and add a CHANGELOG.md entry).

## 1. Direction

**"Desert paper & Gulf teal"**: warm sand neutrals, deep teal as the brand colour, date-palm
gold as the highlight. Calm, airy, generous whitespace so Arabic glyphs can be large. Subtle
*mashrabiya* dot pattern (`.bg-pattern-mashrabiya`) in hero areas only.

- Rounded, soft geometry: cards `rounded-3xl`, controls `rounded-xl/2xl` (`--radius: 0.875rem`).
- Light borders, `shadow-xs` at rest, `shadow-lg` on hover for clickable cards.
- Light + dark themes (next-themes, `class` strategy). Every token has a dark value.

## 2. Colour tokens (OKLCH, in `:root` / `.dark`)

| Token | Use |
|---|---|
| `background`, `foreground`, `card`, `popover` | Surfaces & text (shadcn semantic tokens) |
| `primary` | Gulf teal — primary actions, active nav, focus ring |
| `secondary`, `muted`, `accent` | Quiet surfaces, chips, hover states |
| `gold` | Fills: achievements, highlights, the writing line, activity step segments |
| `gold-ink` | Gold as ink: icons, diacritic marks, diagram strokes (≥ 3:1; in dark mode equal to `gold`) |
| `success`, `destructive`, `warning` | Answer feedback (correct / wrong / caution) |

### 2.1 Positional-form colour code — the core learning aid

Used **everywhere** a letter form is shown. Never reuse these colours for anything else.

| Position | Token | Tailwind | Meaning |
|---|---|---|---|
| Isolated | `--form-isolated` (ink slate) | `text-form-isolated` / `bg-form-isolated` | Stand-alone letter |
| Initial | `--form-initial` (teal) | `text-form-initial` | Start of a connected run |
| Medial | `--form-medial` (amber) | `text-form-medial` | Connected on both sides |
| Final | `--form-final` (coral) | `text-form-final` | End of a connected run |

Class maps: `src/components/arabic/form-color.ts` (`FORM_TEXT_CLASS`, `FORM_BG_CLASS`,
`FORM_SOFT_BG_CLASS`, `FORM_BORDER_CLASS`). The learner can turn colouring off
(`settings.shouldColorForms`); `LetterForm` respects it. **Activities must not colour a
form while the learner is answering a question about its position.**

### 2.2 Contrast floor (WCAG 1.4.3 / 1.4.11)

Form colours, `accent-coral` and `success` also colour small text (diagram labels render at 10–14 px),
so in light mode each is tuned to **≥ 4.5:1 on `--muted`** (diagram panels) and on the 8–10 %
feedback tints over `card` (`bg-success/10`, `bg-destructive/8`, `bg-primary/10`). Measured on
`--muted`: isolated 6.5, initial 4.7, medial 4.6, final 4.9, coral 4.8, success 4.9; on the tints:
success 4.7, destructive 4.9, primary 5.7; `success-foreground` on `success` 5.3. `gold` stays light for fills; anything that
draws *with* gold uses `gold-ink` (3.6 on `--muted`). Section accents are shared by both themes
except `accent-coral`, which `.dark` restores to its brighter value. `--ring` is ≥ 3:1 on the page
in both themes. Re-check any new colour pair with the web-design skill's `scripts/contrast.py`.

### 2.3 Focus and selection

- Plain links, cards and focusable regions get a solid 2 px `--ring` outline on `:focus-visible`
  (zero-specificity base rule in `globals.css`); components that draw their own ring keep it.
- The desktop nav marks the current page with **one shared pill** (`layoutId="main-nav-active"`)
  that slides to the new item on navigation; reduced motion makes it jump.
- On a section page the first unfinished lesson is marked "Up next" (filled number, primary
  border, `aria-current="step"`); every row ends in a chevron.

### 2.2 Section accents

One accent per course section (`curriculum.json → accent`): `teal, sand, coral, indigo,
olive, plum, sky, gold` → `--accent-*` tokens, mapped in `src/lib/accents.ts`
(`text`, `bg`, `softBg`, `border`).

## 3. Typography

| Role | Family | Source |
|---|---|---|
| UI (Latin, full Turkish support) | Plus Jakarta Sans Variable | `@fontsource-variable/plus-jakarta-sans` |
| Arabic display (default) | Amiri — classical Naskh, precise forms | `@fontsource/amiri` |
| Arabic plain (user option) | Noto Naskh Arabic | `@fontsource/noto-naskh-arabic` |
| Glyph vectors (animations) | Amiri WOFF in `public/fonts/` | parsed by opentype.js |

- `--arabic-font-family` switches with `<html data-arabic-font="naskh">` (settings store).
- Any `:lang(ar)` element gets the Arabic font automatically.

### 3.1 Arabic type scale (all × `--arabic-scale`, user-adjustable 0.8–1.6)

| Utility | Size | Line height | Typical use |
|---|---|---|---|
| `text-arabic-sm` | 1.25rem | 1.9 | Inline words in sentences |
| `text-arabic-base` | 1.625rem | 1.9 | Vocabulary, phrases |
| `text-arabic-lg` | 2.25rem | 1.8 | Cards, choices |
| `text-arabic-xl` | 3.25rem | 1.7 | Letter tiles, word anatomy |
| `text-arabic-display` | 5rem | 1.6 | Letter spotlight |
| `text-arabic-hero` | 8.5rem | 1.45 | Hero glyph, quiz prompt |
| `text-arabic-giant` | 13rem | 1.3 | Showcase glyph (Amiri glyphs are small relative to the em box) |

Arabic needs a taller line height than Latin — never set `leading-none` on Arabic except
inside fixed-size glyph boxes.

## 4. Arabic rendering rules

1. **Always** render Arabic via `<ArabicText>` (sets `lang="ar" dir="rtl"` + font + size).
2. A single letter form: `<LetterForm letter position />` (ZWJ shaping with the real font).
3. Word split into coloured letters: use `analyzeLetters` + `toRenderClusters` +
   `renderCluster` from `src/lib/arabic/shaping.ts` (keeps the لا ligature intact).
4. Vector glyph paths: `loadGlyphFont()` + `getGlyphOutline(font, presentationChar(letter, pos))`.
   Outline animations show the **shape**, not real pen stroke order — label them as such.
5. Non-connecting letters (ا د ذ ر ز و + ء, ة, ى, hamza seats on ا/و) have **no initial/medial
   form**. Show a clear "doesn't connect forward" note, never a fake form.

## 5. Motion (`src/config/motion.ts`)

| Token | Value | Use |
|---|---|---|
| `Duration.instant` | 0.12s | Press feedback |
| `Duration.fast` | 0.2s | Feedback bars, toggles |
| `Duration.base` | 0.35s | Question transitions |
| `Duration.slow` | 0.6s | Section reveals, hero swaps |
| `Duration.glyphStroke` | 1.6s | Outline drawing of a glyph |
| `Duration.glyphFill` | 0.5s | Fill-in after the stroke |
| `Ease.standard / emphasized / exit` | cubic-beziers | Enter / attention / leave |
| `Spring.gentle / snappy / bouncy` | springs | Cards / choices / celebrations |
| `Stagger.tight / base / loose` | 0.03 / 0.06 / 0.12s | List reveals |

- Library: `motion` (`motion/react`). `MotionConfig reducedMotion="user"` is global — honour
  `prefers-reduced-motion`; animations must still make sense when skipped.
- Wrong answers shake with the `Shake` token (`Shake.x` keyframes + `Shake.transition` as the
  per-property transition for `x` — keyframes cannot run on a spring); correct answers get a
  check + success tint.

## 6. Components

- Base components: **shadcn/ui** (`src/components/ui/*`, style `radix-nova`). Do not hand-roll
  a button, dialog, sheet, tooltip, tabs, progress, switch, slider, toggle-group, etc.
- App primitives: `src/components/arabic/*`, `src/components/layout/*`, `src/components/common/*`.
- Feature components live in `src/features/<feature>/` (micro-folders per feature).
- Layout widths: `max-w-6xl` pages, `max-w-3xl` lessons/reading.
- Interactive targets ≥ 40px (header controls `size-10` below `md`; `SpeakButton` adds an invisible
  ≥ 44px hit area); quiz choices ≥ 80px tall (`min-h-20`).
- Grid/flex children that hold fixed-width media (stroke player, pager) need `min-w-0`, or phones
  zoom out the whole page. Sweep new pages at 390px.
- Home explainer deck: swipeable scroll-snap row below `md` (next card peeks, dots), grid above.
- Keyboard: number keys pick choices, Enter continues (see `ChoiceGrid`, `ActivityShell`).
- Activity prompts sit in `PromptCard`; pass the question caption as its `label` prop (rendered
  in flow above the prompt) — never position captions absolutely, tall harakat overlap them.
- Words with large Arabic sizes wrap only between words (`ShapedWord` groups clusters per word).

### 6.1 Lesson player (`features/lesson/player`)

Lessons are played step by step, never as one long scroll (pedagogy: CURRICULUM.md §3).

- `buildLessonSteps`: one block per step; a `tip` joins the explanation step before it; each
  activity is its own step; a final **recap** step.
- `StepProgress`: segmented bar (current = `primary`, passed = `primary/40`, upcoming
  activities = `gold/40`), "Step n of N", every segment clickable — nothing is locked.
- `LessonGoals` (`primary/5` card) on step 1; `LessonRecap` on the last step (recap text,
  goals as ticked can-dos, accuracy, jump buttons for skipped activities, next lesson).
  Reaching the recap with every activity passed completes the lesson automatically.
- `StepNav`: Back / Continue ("Skip for now" on an unfinished activity), sticky at the bottom
  on small screens. Buttons are 44px tall on phones and respect `env(safe-area-inset-bottom)`.
- After step 1 the lesson header is compact (title only); `StepProgress` is sticky under the site
  header and names the current step. A separate scroll anchor brings each new step's start into view
  after render. Visited steps stay mounted (`hidden`) so activity state survives; the
  active step enters with `animate-in fade-in slide-in-from-bottom-2` (off for reduced motion).
- Each step is wrapped in `ActivityActiveContext` (`value = isCurrent`): activities read it via
  `useIsActivityActive()` and ignore window keyboard shortcuts while hidden. On a step change
  focus moves to the new step container (`tabIndex={-1}`), never staying on Continue/Skip.
- Section cards and section pages show `SectionPathHint` (start here / recommended after /
  start any time).

### 6.2 State variants (`globals.css`)

radix-nova components style states with custom variants defined in `globals.css`:
`data-open`, `data-closed`, `data-checked`, `data-unchecked`, `data-active` (also matches
`data-state="on"`), `data-popup-open`, `data-horizontal`, `data-vertical`. They match both
Radix `data-state`/`data-orientation` attributes and bare boolean data attributes. Use these
instead of raw `data-[state=…]:` selectors.

### 6.3 Explainer cards (`features/explainers`)

One idea per card, after the *card-content* "field-notes" formula: a diagram panel, a title
(numbered in decks), an optional italic serif kicker, a one-idea body and a concrete "Like …" /
"Tıpkı … gibi" example with a gold rule. Used as the `explainer` lesson block (eyebrow "Key idea")
and as the home deck (`content/home/explainers.json`, text in `home → explainers`).

- `ExplainerCard` (layout), `CardText` (markup `**bold**`, `*italic*`, `[[accent]]`; Arabic runs via
  `MixedText`), `DiagramSvg` (1000×560 viewBox, decorative, `aria-hidden`).
- Diagrams are `DiagramDef`s in `diagrams/<area>/<name>.tsx`, id `"<area>/<name>"`, registered in
  the area's `index.ts` and merged in `diagram-registry.ts`. Each declares the label keys it reads;
  labels are locale text (`…labels.<key>`), uppercased by CSS. Arabic only via `SvgArabicText`
  with strings from content loaders.
- **Room for the ink.** `SvgArabicText` centres on (x, y) as if the text were Latin, but Arabic
  dots, marks and tails (ي ر و م, kasra, shadda) reach far below the baseline and above the
  letter. Size every box around the *ink*, not the font size: at least ~15 units of clearance on
  every side, and the same from labels, badges and the viewBox edge. Check new diagrams in
  `/dev/explainers` in both themes.
- In HTML, never put a letter in a fixed-height box (`size-16`, `h-12`): Arabic size is a user
  setting (`--arabic-scale` up to 1.6×). Use `min-h-*` / `min-w-*` so the box grows, and keep
  the size's line height (marked letters use `leading-[2]`) instead of `leading-none`.
- Colours come only from the `.dg-*` role classes in `globals.css` (light + dark):

| Class | Token |
|---|---|
| `dg-ln` / `-thin` / `-bold` (+ `dg-dash`) | `foreground` stroke, 4 / 2.5 / 6 units |
| `dg-st-a` / `-b` / `-c` / `-muted` | `primary` / `accent-coral` / `gold-ink` / `muted-foreground` |
| `dg-fill-a` / `-b` / `-c` / `-soft` / `-paper` / `-ink` / `-panel` | `primary` / `accent-coral` / `gold` / 16 % `primary` / `card` / `foreground` / `muted` |
| `dg-lbl` (+ `-sm` / `-lg` / `-a` / `-b` / `-muted` / `-plain` / `-on-a`) | UI sans, 40 / 32 / 52 units, uppercase |
| `dg-hl` | `gold` at 75 % |
| `dg-ar` | `--arabic-font-family` |
| `dg-form-*` | positional-form colours — only in diagrams about positional forms (§2.1) |

- QA: the dev-only gallery `/dev/explainers` (404 in production) shows every card of a locale.
  The validator checks text, diagram ids, label keys and length limits (title ≤ 6, body ≤ 40,
  example ≤ 32 words — warnings).

## 7. Site icon

`public/icon.svg` and the raster set (`favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`,
`site.webmanifest`) are generated by `node scripts/brand/icon.mjs` (add `--preview` for a size
sheet in `.strokes-out/`). Motif: the Amiri ح in `--background` cream on a teal gradient tile,
resting on a `--gold` writing line, with a faint mashrabiya lattice; favicon sizes drop the line
and enlarge the letter. Colours are converted from the light-theme OKLCH tokens inside the
script — change the tokens there too, then regenerate; never hand-edit the files.
