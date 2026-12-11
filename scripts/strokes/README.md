# Stroke authoring (handwriting animation data)

The stroke player (`src/features/strokes/`) animates a pen writing each letter form.
Its data lives in `src/content/strokes/<family>.json`, one file per letter family,
keyed `"letterId:position"`. **Do not edit those JSON files by hand.** Write a
waypoint plan in `scripts/strokes/plans/<family>.json` and generate the data from it.

## Coordinate frame

Font units of Amiri (`public/fonts/amiri-arabic-400.woff`): **x to the right, y downwards,
baseline at y = 1000**, roughly 0–1000 wide. It is the same frame as `getGlyphOutline`.

## Tools

```bash
# 1. Look at the glyph skeleton: prints endpoints, junctions and components (dots), writes a sheet
node scripts/strokes/skel.mjs <sheetName> ayn:isolated ayn:initial ayn:medial ayn:final
qlmanage -t -s 1400 -o .strokes-out .strokes-out/<sheetName>.svg   # → .strokes-out/<sheetName>.svg.png
# (a sheet shows 4 forms in a 2×2 grid; the PNG is cropped square, so put at most 4 forms per sheet)

# 2. Build strokes from the plan; writes src/content/strokes/<family>.json and a check sheet
node scripts/strokes/plan.mjs <family>                 # all forms in the plan
node scripts/strokes/plan.mjs <family> ayn:final       # only some forms (others are kept)
qlmanage -t -s 1400 -o .strokes-out .strokes-out/plan-<family>.svg

# 3. Read the generated "how to move the pen" text (what learners see)
pnpm exec tsx scripts/strokes/narrate.ts <family>      # add --tr for Turkish

# 4. Validate (dot counts, every stroke inside the glyph outline)
pnpm validate:content 2>&1 | grep "strokes/"
```

Look at the PNG sheets with an image viewer (the Read tool shows PNGs). In plan sheets, red is
a body stroke, orange a mark and blue a dot. The numbered circle is the start, and the arrowhead
shows the direction.

## Plan format

```jsonc
{
  "_note": "free text: sources and decisions",
  "ayn:isolated": {
    "source": "general-rule",          // or "mastering-arabic-script" or "authored" (see below)
    "strokes": [
      { "kind": "body", "via": [[x,y], [x,y], ...] },
      { "kind": "body", "isDelayed": true, "via": [...] }  // written after the whole word (ط stem, ك top)
    ]
  },
  "ghayn:isolated": { "like": "ayn:isolated" }   // sibling with the same body: reuse the plan
}
```

- **Waypoints** `[x, y]` snap to the skeleton, and the stroke follows the skeleton between
  them (shortest way, avoiding pixels this stroke already used). Put waypoints at the start, at
  every turn of direction, at junctions, and **three or more around a loop** so that it goes
  round the correct way. Revisiting a waypoint makes a retrace (for example up the stem of ل and
  back down).
- `[x, y, 1]` is a **free** waypoint: it does not snap, and segments touching it are straight
  lines that get smoothed later. Use free waypoints for filled loops the skeleton cannot follow
  (Amiri fills some small counters).
- `extend`: `"both"` (default), `"start"`, `"end"` or `"none"`. An open end is pushed out to
  the stroke tip along its tangent. Use `"end"` when the stroke starts *inside* the letter (for
  example م starts at the junction in its middle).
- **Dots are added automatically** after the body strokes (one per dot, right to left; merged
  2- and 3-dot clusters are split). Use `"dots": "none"` to suppress them. If a small non-dot
  component (a hamza-like mark) is being taken as a dot, list its component id in
  `"notDots": [id]` (ids are printed by `skel.mjs`) and add it as a `"kind": "mark"` stroke.
- `kind`: `body` (the letter; a delayed stem is still `body` + `isDelayed`), `mark` (a separate
  sign such as the small zigzag inside isolated ك). `dot` is generated, never written by hand.

## Order rules (from docs/research/reports/Arabic handwriting letter distinctions.md)

- Write right to left. Draw the body first, then lift the pen, then add the dots.
- **Isolated and initial** forms start where a writer starts the letter (usually its top or
  right end).
- **Medial and final** forms start at the **right-hand join on the baseline** (the pen arrives
  from the previous letter). Medial forms also end at the **left-hand join**.
- Most strokes are one continuous pen-down movement. Retracing an upstroke is normal (joined
  ل: up, then back down the same line).
- Sourced orders (*Mastering Arabic Script*, Wightwick & Gaafar, everyday hand), which use
  `"source": "mastering-arabic-script"`:
  - ج ح خ: start slightly above the line, loop round clockwise (the head), then the tail.
  - ه isolated: clockwise. م: start in the middle, tight clockwise circle, then left and down.
  - ط ظ: bottom loop first, clockwise; the vertical stroke (and the ظ dot) after the word.
  - ك joined: lower body first; the slanted top is delayed like crossing a t.
  - ل joined: up, then retrace down.
  - Dots go after the word; hamza goes after the word.
- **Not covered by any source:** the direction of the ع head, the ص/ض loop, the ف/ق loop, و,
  ي, لا. Choose the most natural movement for a fluent right-handed writer, use
  `"source": "authored"`, and note your choice in `_note`. `"general-rule"` means only the
  general rules above were needed, so there is no direction choice to justify.

## Done means

- The path stays inside the ink (the validator samples it). It covers the whole body and leaves
  no visible branch undrawn (small font serifs may be skipped).
- Arrows go in the writing direction, and the narration reads sensibly.
- `pnpm validate:content` shows no `strokes/` errors for your forms.
