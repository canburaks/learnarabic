# CURRICULUM.md — how Harf Harf teaches

The curriculum exists for one person: a Turkish (or, in `en`, English) speaker with no Arabic who
wants to **read signs, menus and names, and say the basic phrases** anywhere Arabic is written.
Content stays location-neutral: no single city or country is the setting. Every lesson is
judged against two questions: *can a complete beginner follow it without help?* and *will they
still know it next week?*

**Version 3 (2026-12-10).** The why behind every rule is in
[LEARNING-STRATEGY.md](LEARNING-STRATEGY.md) (evidence-labelled); PLAN.md tracks the work.
Data lives in `src/content/curriculum.json` + `src/content/sections/*.json`, text in
`public/locales/{tr,en}/section-*.json`.

## 1. History

- **v1 audit (2026-12-05):** vowels came too late, rules before examples, 12–16 blocks per lesson,
  endless scroll, hidden dependencies, jargon. Fixed in v2 (step player, ≤ 3 letters, vowels in
  section 1, goals + recap).
- **v2 → v3 (2026-12-10):** the research review found v2 teaches well *inside* a session but does
  little to make learning last, to train the ear, or to handle Turkish-specific traps. v3 adds
  spaced review, item-level mastery, elaborated feedback, recall tasks, minimal-pair listening,
  Turkish bridges (reverse loans, false friends), vowel fading and a Gulf/MSA variety policy.

## 2. Principles (apply to every new or edited lesson)

1. **One goal per lesson.** If the title needs "and", it is two lessons.
2. **At most 3 new letters per lesson** *[convention — no study sets the number]*. A letter whose
   only difference is dots counts as new. Deliberate exceptions — keep them:
   `script-basics/non-connectors` (recognition-only rule) and `script-basics/dots-and-skeletons`
   (ت ث ن ي together because `first-words` needs ن and ي).
3. **Example before rule.** Show a real word first; name the rule after the learner has seen it.
4. **Learn → recognise → produce.** After 2–3 explanation steps comes an activity; recognition
   (multiple choice with look-alike lures) comes before production (write-from-memory, word
   builder). A lesson never ends on explanation.
5. **Readable from day one, then fade.** The three short vowels are taught in section 1. Words
   are voweled while new; reading practice moves to **unvoweled sign reading** (the English line
   of a bilingual sign is the answer key).
6. **Turkish first — but never a false anchor.** Use the Turkish terms (*üstün, esre, ötre, cezm,
   şedde, tenvin, elif-be*) with the Arabic term in parentheses. Link each **letter** to Turkish
   words it hides in (sabır → ص, hayat → ح, kalem → ق). For the nine hard letters
   **ض ط ظ ص ع ح خ غ ق** do **not** say "sounds like Turkish X": describe where the sound is made
   (articulation), play it, and contrast it with its Turkish look-alike sound in a minimal-pair
   drill. Mark Turkish analogies as "approximate".

   **6b. English first, for English speakers (`en` locale) — same rule, different anchors.**
   English text is written *for* English speakers, never as a translation of the Turkish
   course. Use the standard English names (*fatḥa, kasra, ḍamma, sukūn, shadda, tanwīn*).
   Genuine anchors only: ث = *th* in "think", ذ = *th* in "this", خ ≈ *ch* in Scottish "loch" /
   German "Bach", the tapped ر ≈ the American flap in "butter" (approximate, dialects differ).
   **No anchor at all** for ع ح ق غ and the emphatics ص ض ط ظ — articulation + minimal pair,
   exactly as for Turkish. English-specific traps to name: long vowels must not glide
   (ي is not "ay"), unstressed vowels must not fade to *uh*, doubled consonants are held, and
   h ≠ ḥ (ه/ح). Link letters to **English words of Arabic origin** they hide in
   (sofa → ص, coffee → ق, algebra → ج) only with a cited etymology. Where a Turkish note has no
   genuine English counterpart, the English locale simply omits it (optional fields) or the
   block is gated with `audiences` — never invent a parallel.
   **6c. Turkish is written as Turkish.** The `tr` text is never a translation of the English
   text (nor the other way round): read the other locale only to know what idea a key carries.
   Turkish titles use sentence case (only the first word and proper nouns capitalised). Card
   examples are concrete Turkish-first cases — a real Arabic word, a Turkish word of Arabic origin,
   Osmanlıca, a Turkish spelling fact — not the English "Like …" formula (no "Tıpkı … gibi"
   templates). Recaps keep rule · trap · hook as natural sentences, not behind fixed labels: no
   "Tuzak: / Hatırlatma:", and no new stock label ("Kolay hatırla:") in lesson after lesson. Fixed terms: yalın · başta · ortada · sonda; üstün · esre · ötre · cezm · şedde ·
   tenvin; güneş / ay harfleri; ال = "el- takısı".
7. **Say what you will learn, then what you learned.** 2–3 *goals* on the first step, a short
   *recap* on the last.
8. **Never block.** Sections stay freely selectable; order is a recommendation
   (`recommendedAfter`), shown as a hint, never a lock.
9. **Everything taught is reviewed.** Every activity answer feeds the spaced-review queue; a
   lesson is a first encounter, not the end. Same-day accuracy never marks an item *learned*.
10. **Feedback teaches.** Every wrong answer names the distinguishing feature (dots, position,
    joining, sound, register) and shows the chosen and correct answers side by side.
11. **Hear the difference.** Each hard sound contrast gets a minimal-pair drill right after its
    letters are introduced. Activities stay completable without audio; the no-audio fallback is
    labelled a sound-knowledge check.
12. **Speak the city's variety, read the standard.** Script and signs are MSA. Phrases show the
    Gulf form as the spoken target with MSA beside it. Only research-verified Gulf forms are
    added; everything else waits for native review.

## 3. Lesson anatomy (the step player) and the review loop

```
[Goals] → [Explain] → [Explain + tip] → [Recognise] → … → [Produce] → [Recap + "N items queued"]
                                                                              │
             Today page: due reviews first (interleaved look-alikes) ◄────────┘  1 · 3 · 7 · 16 · 35 · 75 · 150 days
```

- Progress bar + "Step 3 of 9" + Back / Continue. Activities can be skipped; the lesson is
  *completed* (move-on gate) when every activity is done with ≥ 70 % accuracy.
- An **item** (letter, word, phrase, number, mark, sound contrast, loan, false friend) is
  *learned* after ≥ 3 correct answers on ≥ 2 different days; it then returns on the schedule.
- Lesson duration is computed from its blocks (`estimateLessonMinutes`).

## 4. The learning path

Recommended order (soft). ★ = new or changed in v3.

| # | Section | Recommended after | Lessons |
|---|---|---|---|
| 1 | Script basics | — | direction & joining · four forms · the six non-connectors · dots & skeletons · first vowel marks (★ + short/long listening) · first words |
| 2 | Letter families | Script basics | ا ب ت ث · ن ي · ج ح خ · د ذ · ر ز و · س ش · ص ض (★ س/ص, د/ض drills) · ط ظ (★ ت/ط, ز/ذ/ظ drills) · ع غ (★ ء/ع, غ/خ drills) · ف ق · ك ل (★ ك/ق drill) · م ه (★ ه/ح/خ drill) — ★ every lesson: write-from-memory + reverse-loan for its hard letters |
| 3 | Special forms | Letter families | hamza ء أ إ · hamza on و ي · ة · ى · لا & آ |
| 4 | Vowel marks in depth | Script basics | short vowels · long vowels (★ length drill) · cezm & şedde (★ gemination drill) · tenvin · reading syllables |
| 5 | Sun & moon letters | Vowel marks | the article ال · sun letters · moon letters · practice |
| 6 | Numbers | Script basics | digits (both systems) · 1–10 · 11–100 · prices · phones & plates |
| 7 | Reading practice | Letter families, Vowel marks | cognates · ★ false friends · street signs · places · food · ★ signs without vowels |
| 8 | Everyday phrases | — (transliterated, start any time) | ★ Gulf sounds & variety · greetings · courtesy · work · shopping & taxi · restaurant · emergencies |

## 5. Content rules for goals & recap

Locale keys per lesson (both languages, validator-enforced):

- `lessons.<id>.goals` — 2–3 lines separated by `\n`, each a concrete *can-do*:
  "ب'yi dört biçimde tanıyabileceksin." Not "Be harfini öğreneceğiz."
- `lessons.<id>.recap` — 2–4 short sentences: the rule in one line, the trap to avoid, one
  memory hook. No new information.

## 6. Later (not scheduled)

- Speaking track with record-and-compare (no automatic scoring for Gulf — no API supports ar-AE).
- Glossary tooltips for remaining jargon.
- FSRS scheduler once enough review history exists.
