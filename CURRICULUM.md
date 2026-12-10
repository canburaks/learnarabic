# CURRICULUM.md — how Harf Harf teaches

The curriculum exists for one person: a Turkish speaker with no Arabic who is moving to Abu
Dhabi and wants to **read signs, menus and names, and say the basic phrases**. Every lesson is
judged against one question: *can a complete beginner follow it without help?*

Data lives in `src/content/curriculum.json` + `src/content/sections/*.json`, text in
`public/locales/{tr,en}/section-*.json`. This file explains the **why**; PLAN.md tracks the work.

## 1. What went wrong in v1 (audit, 2026-12-05)

| Problem | Where | Effect on a beginner |
|---|---|---|
| Vowel marks taught in section 4 | `vowels` | Every word in sections 1–3 is shown voweled, but the learner cannot pronounce it. `first-words` even says "harakat come later". |
| Rule before example | `four-forms`, `direction-and-joining` | Lesson 1 asks the learner to *build words* before they know a single letter. |
| Overload | letter-family lessons | 12–16 blocks and 4–5 new letters per lesson, labelled "8 min". |
| Endless scroll | lesson page | No sense of progress, no goal at the start, no summary at the end. |
| Hidden dependencies | section grid | Sections are "independent", but reading practice silently needs the vowel marks. |
| Jargon | various | *rasm*, *harakât*, *tā' marbūṭa* appear before their Turkish equivalents. |

## 2. Principles (apply to every new or edited lesson)

1. **One goal per lesson.** If the title needs "and", it is two lessons.
2. **At most 3 new letters per lesson** (a letter whose only difference is dots counts as new).
   Deliberate exceptions — keep them: `script-basics/non-connectors` shows all six
   non-connectors as one rule (recognition only; each is taught properly in letter families),
   and `script-basics/dots-and-skeletons` introduces ت ث ن ي together because `first-words`
   needs ن and ي.
3. **Example before rule.** Show a real word first; name the rule after the learner has seen it.
4. **Learn → check → practise.** Each step shows one thing; after 2–3 explanation steps comes an
   activity. A lesson never ends on explanation.
5. **Readable from day one.** The three short vowels are taught in section 1, so every syllable
   the learner meets afterwards can be sounded out.
6. **Turkish first.** Use the terms Turkish speakers already know — *üstün, esre, ötre, cezm,
   şedde, tenvin, elif-be* — and give the Arabic term in parentheses. Link every new sound to a
   Turkish word (kitap, kalem, nur, muallim).
7. **Say what you will learn, then what you learned.** Every lesson has 2–3 *goals* (shown on
   the first step) and a short *recap* (shown on the last step).
8. **Never block.** Sections stay freely selectable; the order is a recommendation
   (`recommendedAfter`), shown as a hint, never a lock.

## 3. Lesson anatomy (the step player)

A lesson is played **one step at a time** (`features/lesson/player`), never as one long page:

```
[Goals]  →  [Explain]  →  [Explain + tip]  →  [Activity]  →  …  →  [Recap + finish]
 step 1      one block     a tip rides along    one per step        goals reviewed,
            per step       with its block                           accuracy, next lesson
```

- Progress bar + "Step 3 of 9" + Back / Continue. Activities can be skipped, but the lesson is
  only *completed* when every activity is done with ≥ 70 % accuracy.
- Visited steps stay mounted, so a half-finished activity survives going back.
- Lesson duration is **computed from its blocks** (`estimateLessonMinutes`), never hand-written.

## 4. The learning path

Recommended order (soft). ★ = changed in v2.

| # | Section | Recommended after | Lessons |
|---|---|---|---|
| 1 | Script basics | — | direction & joining · four forms · the six non-connectors · dots & skeletons · ★ **first vowel marks (üstün, esre, ötre)** · first words |
| 2 | Letter families | Script basics | ا ب ت ث · ن ي · ج ح خ · ★ د ذ · ★ ر ز و · ★ س ش · ★ ص ض · ★ ط ظ · ★ ع غ · ★ ف ق · ★ ك ل · م ه |
| 3 | Special forms | Letter families | ★ hamza ء أ إ · ★ hamza on و ي · ة · ى · لا & آ |
| 4 | Vowel marks in depth | Script basics | short vowels in depth · long vowels · cezm & şedde · tenvin · reading syllables |
| 5 | Sun & moon letters | Vowel marks | the article ال · sun letters · moon letters · practice |
| 6 | Numbers | Script basics | digits · 1–10 · 11–100 · prices · ★ phones & plates |
| 7 | Reading practice | Letter families, Vowel marks | cognates · Abu Dhabi signs · places · food |
| 8 | Everyday phrases | — (transliterated, start any time) | greetings · courtesy · work · shopping & taxi · ★ restaurant · emergencies |

## 5. Content rules for goals & recap

Locale keys per lesson (both languages, validator-enforced):

- `lessons.<id>.goals` — 2–3 lines separated by `\n`, each a concrete *can-do*:
  "ب'yi dört biçimde tanıyabileceksin." Not "Be harfini öğreneceğiz."
- `lessons.<id>.recap` — 2–4 short sentences: the rule in one line, the trap to avoid, one
  memory hook. No new information.

## 6. Later (not scheduled)

- A **speaking track** usable from day one via transliteration (phrases + audio, no script).
- Glossary tooltips for remaining jargon.
- Daily spaced-repetition queue across sections.
