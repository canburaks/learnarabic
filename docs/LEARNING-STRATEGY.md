# LEARNING-STRATEGY.md — how Harf Harf makes Arabic stick

Version 3 (2026-12-10). Derived from
[research/reports/Arabic learning and teaching methods.md](research/reports/Arabic%20learning%20and%20teaching%20methods.md)
and its notes in `research/notes/`. CURRICULUM.md turns this into lesson rules; PLAN.md tracks
the work. **No study tests these methods on adult Turkish speakers learning Arabic script** —
every rule below is an inference from adjacent evidence, labelled by strength. We make no
efficacy claims in the UI until Harf Harf collects its own data.

Evidence labels: **[strong]** meta-analyses / replicated · **[moderate]** a few empirical
studies · **[weak]** single small study or expert opinion · **[convention]** no evidence, kept
because it is sensible.

## 1. Re-evaluation of v2 (what the research changed)

| v2 assumption | Verdict | v3 change |
|---|---|---|
| A lesson is "done" when its activities reach 70 % in one sitting | Conflicts — same-day accuracy decays; retention needs retrieval on separate days [strong] | 70 % stays a *move-on* gate. Each **item** is *learned* only after ≥ 3 correct retrievals on ≥ 2 different days, and comes back on an expanding schedule |
| Progress = completed lessons | Conflicts — completion ≠ retention [strong] | Progress = items learned / due; the **Today** session (reviews first, then new) is the main entry |
| Right/wrong feedback is enough | Conflicts — right/wrong d≈0.05 vs elaborated d≈0.49 [moderate] | Every wrong answer names the distinguishing feature (dots, position, sound) and shows chosen vs correct |
| Mostly multiple choice | Partly OK — MC with plausible lures works; generation adds d≈0.4 [moderate] | Recognition first, then recall: write-from-memory, word building, reverse loans |
| "Link every new sound to a Turkish word" (§2.6) | Conflicts for ض ط ظ ص ع ح خ غ ق — the nearest Turkish sound *is* the documented error [moderate] | Link the **letter** to the Turkish word it hides in; teach the **sound** by articulation + audio + contrast drills |
| Audio optional, one Web Speech voice | Conflicts — perception training needs variability and feedback [strong for HVPT in general] | Minimal-pair listening drills; audio layer prefers bundled clips, rotates voices; honest fallback |
| Everything shown fully voweled | Incomplete — vowels help beginners [moderate] but real signs are unvoweled | Vowel support fades: full → unvoweled sign reading with the English line as answer key |
| Gulf vs MSA badges | Partly wrong labels (fixed 2026-12-10) | Variety policy: script = MSA-neutral; speech target = Gulf with MSA beside it; only verified Gulf forms |
| ≤ 3 new letters, family order | No evidence either way | Kept, labelled **[convention]** |

## 2. The seven pillars

### P1 — Spaced retrieval is the backbone [strong]
- Every answered item (letter, word, phrase, number, diacritic, sound contrast, loan, false
  friend) gets a schedule: `config/learning.ts → ReviewConfig.intervalsDays` = 1, 3, 7, 16, 35,
  75, 150 days. A correct answer advances one step **at most once per local day** (same-day
  repeats cannot fake spacing). A wrong answer drops one step and makes the item due again
  today.
- *Learned* = ≥ 3 correct answers on ≥ 2 distinct days and step ≥ 2. Lapses can un-learn.
- Per-item history (timestamps + outcomes) is stored so a later move to FSRS is possible.
- Code: `lib/progress/scheduler.ts`, `stores/progress-store.ts` (v2, migrates v1 boxes).

### P2 — Today: review first, then a little new [strong + convention]
- `/today` builds a session from due items (cap `dailyReviewCap`, most-overdue first,
  confusable letters interleaved), then offers the next lesson. New material per lesson stays
  ≤ 3 letters / ≈ 6 new elements [convention, consistent with ~4-chunk working memory].
- Lesson recap tells the learner which items just entered their queue and when they return.

### P3 — Feedback that teaches [moderate]
- Wrong answer → name the difference ("ب has **one dot below**; you chose ن, **one dot
  above**"), show both side by side, say the rule (position, joining, sun/moon, sound).
- Code: `features/activities/shared/explain/*`, letter `dots` data, `describeLetterDifference`.

### P4 — Recognise, then produce [moderate]
- Order inside a lesson: see it → recognise it (MC with look-alike lures) → produce it
  (write-from-memory, word builder). Handwriting helped Arabic-naive adults name and write
  letters [weak–moderate: one study, 36 completers]; it did **not** improve word reading, so
  writing is a support, not the goal. Hand-authored stroke order stays deprioritised.
- Interleave dot-twins and look-alikes in review after blocked introduction (g≈0.42, larger for
  similar categories) [moderate]. Letter `lookalikes` data drives lures and interleaving.

### P5 — Hear the difference [strong in general, untested for Arabic/Turkish]
- Minimal-pair drills (`minimal-pair` activity, `content/minimal-pairs.json`): س/ص, ت/ط, د/ض,
  ذ/ظ/ز, ه/ح/خ, ء/ع, ك/ق, short/long vowel, single/double consonant — placed right after the
  letters are introduced. Many contexts > many voices.
- Audio layer (`hooks/use-audio.ts`): bundled clip (`content/audio.json`) → Web Speech with
  voice rotation → **fallback = sound-knowledge check**, labelled as such (not perception
  training). Activities stay completable with no audio.
- Real Gulf + MSA recordings are **blocked on the owner** (budget, licence, speaker).

### P6 — Learner-language bridges, both ways [moderate]

Each locale is a separate audience (AGENTS.md §5): `tr` = Turkish speakers, `en` = English
speakers. Content is location-neutral for both (no single city or country as the setting). Shared
lessons carry audience-specific text; audience-only lessons/blocks are tagged `audiences`.

**P6a — Turkish bridges (tr)**
- Cognates are the head start: ~6,500 Arabic-origin Turkish words. The `reverse-loan` activity
  asks which Arabic letter hides behind a Turkish sound (zabıta → ض, sabır → ص, hayat → ح,
  kalem → ق), using the groups Turkish collapsed: z = ز ذ ض ظ · s = س ص ث · h = ه ح خ ·
  t = ت ط · k = ك ق · d = د ض · ' = ء ع.
- False friends are a hazard: `false-friend` activity + module (misafir ≠ مسافر "traveller",
  mektep ≠ مكتب "office", şarap ≠ شراب "any drink", hayran ≠ حيران "confused" …).
- Turkish terms first (üstün, esre, ötre, cezm, şedde, tenvin) — esre is "i" never "e", ötre "u"
  never "o/ü". Quran-course learners: reading transfers, pronunciation needs re-tuning.
- Short vs long vowels get an early listening drill (Turkish has no length contrast).

**P6b — English bridges (en)** — English has far fewer Arabic loans than Turkish, so the head
start is different:
- **English words written in Arabic letters** (مول mall, تاكسي taxi, كافيه café, بنك bank …)
  are everywhere on signs and menus in Arab cities: the learner decodes a word they already know (the
  meaning check is built in) and learns how Arabic spells p, v, g, e, o. Shared lesson, useful
  to Turkish speakers too.
- **Arabic loans in English** (coffee ← قهوة, sofa ← صفّة, zero/cipher ← صفر, algebra ← الجبر,
  magazine ← مخازن …) drive the `reverse-loan` activity with English sound groups. Only
  etymologies with a cited source; contested ones (average, hazard, racket) are left out.
- **Meaning drift** (safar ≠ safari) is a minor hazard for English speakers: one short set at most.
- Sound work: th-sounds ث ذ are an advantage (fewer drills), while h/ḥ, k/q, the throat letters,
  emphatics, vowel length and gemination are the English speaker's hard contrasts.

### P7 — Read the real city, speak its variety [moderate / extrapolation]
- Vowel fade: voweled while learning, then **sign reading** (`sign-read` activity) with
  unvoweled words; the English line of a bilingual sign is the built-in answer key.
- Both digit systems (٠–٩ and 0–9).
- Variety policy: script and signs = MSA; spoken target = Gulf, shown beside MSA, with a Gulf
  sound card (ق ≈ g by default; ك → ch, ج → y optional). Only research-verified Gulf forms
  (أبا, وين, شو, الحين, وايد, شلونك, شعلومك, زين) are added. The research data came from
  Dubai/northern-Emirates sources; learner copy says only that Gulf forms vary by country and to
  follow a local speaker. A native Gulf-speaker review is **blocked on the owner**.
- Framing: a few words of Arabic are courtesy, orientation and inclusion — English often
  covers services in big cities. No "you need this to survive" copy.

### Motivation [moderate / weak]
- Reward retrieval, not time on app: milestones are can-do statements reached through learned
  items. Forgiving streak (one missed day is free) + weekly goal. No leaderboards, no punitive
  resets [Sailer & Homner g≈0.25 behavioural; Lally: one missed day doesn't hurt].

## 3. Can-do milestones (Novice targets, our proposal — not official ACTFL wording)

1. Recognise every letter in all its positions.
2. Sound out a voweled word.
3. Read numbers, prices and phone numbers in both digit systems.
4. Read common unvoweled signs (with the English line as a check).
5. Greet, thank and ask "where / how much" in Gulf Arabic, knowing the MSA form.

Code: `config/milestones.ts`; progress is computed from learned items only.

## 4. What we will measure (no claims until then)
- Letter-in-position accuracy across separate days; dot-twin confusion rate; review retention
  (correct on due date). Stored locally per item; a future opt-in pilot can compare cohorts
  (Quran-course vs not).

## 5. Open — needs the owner
- Recorded native audio (Gulf + MSA speakers, release form) or vendor TTS (Azure ar-AE
  Fatima/Hamdan, Polly Hala) — cost and licence decision.
- Gulf native-speaker review of every Gulf row; Holes (2010) / Leung et al. (2020) checks.
- Field photo audit of real signs, menus, price tags (voweled? digits? dialect?).
