# Arabic script acquisition for adult beginners (evidence review for Harf Harf)

Method note: ~19 tool calls (web search + a few fetches). Many primary PDFs (PMC, Cambridge, Michigan Deepblue) were blocked or only seen as abstracts/snippets; where I only saw an abstract or a search summary I say so. Evidence tags: [meta-analysis/RCT] | [empirical study] | [expert consensus] | [practitioner/anecdote]. Most Arabic-script literature is on NATIVE CHILD readers; transferability to adult Turkish L2 is flagged per item. I found NO meta-analysis or RCT specific to adult L2 Arabic script learning.

## 1. What makes the Arabic script hard (similarity, dots, positional forms, connectivity)

### Takeaway
Difficulty is mainly attributable to (a) many letters sharing one skeleton and differing only by dots, (b) 2-4 context-dependent allographs per letter (100+ shapes), and (c) letter knowledge being the key bottleneck for early reading, apparently because letter identification is attentionally costly. Evidence is mostly native children/adults; adult-L2 direct evidence is thin.

### Cited Findings
- Arabic has 28 letters, with written forms changing by position (initial/medial/final), giving over one hundred allographs; six letters do not connect to the following letter, leaving gaps inside words; many letters share a shape and differ only in dots (b/t/th). In 101 Lebanese first graders, letter knowledge was the strongest predictor of syllable and word reading fluency; visual attention span affected reading only via letter knowledge (r = .57 with LK). Authors hypothesise Arabic letters need more attention for fine-grained feature processing (hypothesis, "direct evidence still lacking"). [empirical study; native children] — [Ghandour et al. 2025, Frontiers in Psychology](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1628051/full)
- Same paper cites earlier work that words with more dotted letters are read more slowly. [empirical study via citation; not verified at source] — [Ghandour et al. 2025](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1628051/full)
- Eviatar & Ibrahim (Neuropsychology, 2010) argued visual complexity of Arabic orthography keeps the right hemisphere out of early decoding in young readers; behavioural children-vs-adults studies, not eye-tracking. [empirical study; native] — summarised in search result at [Saady (uv.es)](https://www.uv.es/revispsi/articulos1.15/6SAADY.pdf) (secondary; I could not open the original paper)
- Asaad & Eviatar (2014): letters sharing a base form and differing in dots are "visual neighbours"; Eviatar & Ibrahim (2014) cited as showing similar letters make identification harder, alone and in strings. [empirical study, secondary summary] — [Hermena/Reichle-related reference list via search](https://eprints.soton.ac.uk/402689/1/Ehab_20Hermena_20Final_20copy_20of_20thesis_20Sept_2021016.pdf) (not verified at source)
- Older recognition study: letters with one or two dots were recognised faster than three-dot letters, and dots-below letters faster than dots-above. [empirical study; snippet only, original not identified] — [Egyptian lexical-decision/dots paper (search result)](https://ejle.journals.ekb.eg/article_386284_e134c19a0572223f3b1a907a88bb929d.pdf)
- Using a wrong positional variant (e.g. a final-form letter mid-word) slows reading and reduces accuracy (two studies, per search summary). [empirical study; native adults] — [Frontiers 2020 Arabic orthography paper](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.02059/pdf)
- AlJassmi & Perea (2024, Language and Cognition): masked priming + ERP; visual similarity affected an early perceptual window (N/P150) in both Arabic and Latin, much reduced later; authors suggest letter-identification processes may be roughly alike across scripts, differences arising later. Also provides a visual similarity matrix of Arabic letters/allographs (125 raters) usable to design confusable sets/distractors. [empirical study; skilled adults] — [Cambridge core](https://www.cambridge.org/core/product/848E6071EBBAA5570699C35CB1EB5DB0/core-reader) (abstract level only; full text fetch was blocked)
- Khateb, Taha, Elias & Ibrahim (2013) studied internal word connectivity effects on visual word recognition in skilled vs dyslexic readers; I only saw the citation, not findings. [empirical study; unverified findings] — [Springer reference list](https://link.springer.com/doi/10.1007/s11145-014-9499-y)
- Alkadi (Newcastle 2016 thesis): five letter groups plus two letters are particularly hard for English-speaking learners writing Arabic. [empirical study; thesis; snippet only] — [Alkadi 2016](https://dspace.ncl.ac.uk/jspui/bitstream/10443/3098/1/Alkadi%20H%202016.pdf)
- Boudelaa (2025): Arabic-English bilinguals show transposed-letter priming in Arabic, i.e. L2/bilingual experience modifies Arabic orthographic processing; a 2025 Maryland thesis found no orthographic priming in L2 Arabic learners (processing more morphologically driven). [empirical study; snippets] — [Cambridge](https://www.cambridge.org/core/product/B9018170DC93BDC529CFE1F911FFBED1), [UMD thesis](https://drum.lib.umd.edu/bitstreams/952baa22-c0cd-45b8-8412-537018dbc47a/download)

### Inferences
- Letter-knowledge accuracy (especially among dot-siblings and allographs) is the likeliest rate-limiting step; the course should measure and drill it, not assume it from lesson completion.
- Dot count/position and a published similarity matrix are usable to build confusable-distractor sets (the current `pickDistractors` "similar first" idea is supported in principle).
- Turkish readers' Latin-script habits (left-to-right, no dots-as-discriminator at this scale) likely amplify dot errors; no direct Turkish-L1 study found.

### Gaps
- No located eye-tracking study of crowding/dots specifically (Hermena et al. work covers diacritics, not letter dots). No study found on lam-alif ligature difficulty. Taha and Khateeb primary findings not verified (paywalls). Nothing on Turkish-L1 learners.

## 2. Vowel marks (harakat): help or hurt; weaning

### Takeaway
For beginner/intermediate L2 learners the available evidence says voweled text improves speed, accuracy (and in some studies comprehension); native-reader work agrees for accuracy/ambiguity. The "dependence" worry is a practitioner argument I found no test of. Weaning evidence is absent; partial vowelization is reported as beneficial.

### Cited Findings
- Univ. of Michigan 2018 dissertation, 54 L2 Arabic learners at 3 levels: beginner and intermediate vowelized-text (VT) groups read significantly faster than unvowelized (UVT); VT groups more accurate on target words at all levels. Abstract notes the field is divided over dependence on diacritics (untested there). [empirical study; dissertation; abstract only] — [Deepblue](https://deepblue.lib.umich.edu/handle/2027.42/143923)
- York University dissertation, 48 English-speaking L2 learners: vowelization improved speed, accuracy and comprehension of all groups; partial vowelization very beneficial for accuracy and comprehension. [empirical study; dissertation; abstract only] — [YorkSpace](https://yorkspace.library.yorku.ca/xmlui/handle/10315/39673)
- Frontiers in Psychology 2024, 41 male L2 university students, garden-path sentences: no significant comprehension difference with vowelization. [empirical study] — [Frontiers](https://frontiersin.org/articles/10.3389/fpsyg.2024.1333112) (contradicts the above for comprehension)
- Abu-Rabia (1998): 64 native speakers, 4 text types; vowels significantly improved accuracy for poor and skilled readers; skilled readers did not differ from poor readers on unvoweled homographs. 2020 J. Psycholinguistic Research: short vowelization improved comprehension across Koranic/informative/newspaper/poetic texts. [empirical study; native] — [J Psycholinguist Res 2020](https://link.springer.com/10.1007/s10936-020-09696-6), [Abu-Rabia 1998](https://www.doi.org/10.1023/A:1007906222227)
- Eye-tracking (Hermena, Liversedge & Drieghe 2016, JEP:HPP): skilled readers take up diacritic information parafoveally; inaccurate previews lengthen fixations. 2015 and 2021 studies: diacritics help disambiguate homographic verbs, otherwise sentence structure drives parsing. Skilled readers' text usually omits diacritics except on ambiguous words. [empirical study; native adults] — [Northumbria portal](https://researchportal.northumbria.ac.uk/en/publications/parafoveal-processing-of-arabic-diacritical-marks/), [PLoS ONE 2021](https://clok.uclan.ac.uk/id/eprint/39764/9/39764%20ournal.pone.0259987.pdf)
- Dependence worry: stated as a practitioner argument in the Michigan abstract only. [practitioner/anecdote] — [Deepblue](https://deepblue.lib.umich.edu/handle/2027.42/143923)

### Inferences
- Teaching short vowels in section 1 and showing voweled words early (CURRICULUM §2.5) is consistent with L2 evidence; the evidence base is small (two dissertations, abstract-level).
- Fade design (full -> partial vowels only on ambiguous words -> none for signage, which is usually unvoweled in real life) is plausible but untested; treat as design hypothesis. Real-world Abu Dhabi signs/menus are mostly unvoweled, so a fading stage is needed for the stated goal.

### Gaps
- No longitudinal study of weaning; no adult-L2 study of dependence; effect sizes not obtained (full texts blocked).

## 3. Letter introduction sequence; established courses

### Takeaway
I found no experimental evidence comparing alphabetical vs shape-family vs frequency sequencing in Arabic, for children or adults. Course practice (e.g. Alif Baa is used as the script text in many universities, taught as a standalone intensive block) is practitioner evidence only.

### Cited Findings
- Alif Baa (Brustad, Al-Batal, Al-Tonsi) is the standard script text paired with Al-Kitaab Part One; Leiden runs the script course as an intensive in the week before term, i.e. script-first. [practitioner/anecdote] — [Leiden study guide](https://studiegids.universiteitleiden.nl/courses/100492/modern-standard-arabic-1)
- Qaidah Nooraniyah: described as progression letters -> vowels -> sounds -> combinations -> words/passages; sources are promotional; one Saudi opinion survey of teachers (not outcomes) found ~15% opposed, with objection that it is meant for non-Arabic speakers. No rigorous effectiveness study located. [practitioner/anecdote] — [al-dirassa](https://al-dirassa.com/en/noorani-qaida-method), [Ta'lim journal](https://journal.uinsgd.ac.id/index.php/Talim/article/view/40468/14045)
- Letter-knowledge intervention work (Levin, Saiegh-Haddad et al. 2008, Israeli kindergartners): diglossia shapes letter naming; children shift from colloquial to standard letter names after instruction; learners confuse names of similar-looking letters. [empirical study; native children] — [Cambridge Applied Psycholinguistics](https://www.cambridge.org/core/journals/applied-psycholinguistics/article/abs/early-literacy-in-arabic-an-intervention-study-among-israeli-palestinian-kindergartners/92B5B4C0484D9F42D882423E87F4D279)
- English-language evidence (Roberts, Vadasy & Sanders): single-focus letter-name OR letter-sound instruction produced greater growth on taught content than mixed (preschoolers, English). [empirical study; non-Arabic] — [as summarised in search result](https://files.eric.ed.gov/fulltext/ED583491.pdf)

### Inferences
- Shape families (CURRICULUM section 2 "letter families", dot siblings together) match Alif Baa-style practice but the "at most 3 new letters; dot siblings count as new" rule has no direct empirical backing; it is reasonable load management.
- Since LK predicts later reading (Ghandour 2025), prioritising letters that unlock real words early (the stated "most useful first") is defensible but not tested.

### Gaps
- Madinah course sequence and Alif Baa lesson order details not verified from primary sources. No frequency-based sequencing study found.

## 4. Positional forms: all four at once vs base + rules; explicit rules vs exposure

### Takeaway
No study found directly comparing these. Related: wrong-position forms impair adult reading; Wiley & Rapp trained adults on letters including multiple allographs successfully in ~4 sessions for 20 letters.

### Cited Findings
- Wiley & Rapp (2021, Psychological Science): 42 adults (36 analysed) with no Arabic learned 20 letters including multiple allographs; ~3.7-4.3 sessions to criterion; tested on letter recognition/naming/writing, word spelling and word reading. [empirical study; adults, true L2 script] — [PMC8641140](https://pmc.ncbi.nlm.nih.gov/articles/PMC8641140/)
- Wrong positional variant slows reading (see section 1). [empirical study; native adults] — [Frontiers 2020](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.02059/pdf)

### Inferences
- Showing letters inside real words in all positions (example-before-rule, CURRICULUM §2.3) plus explicit "which letters never connect forward" rule is consistent with available weak evidence; no evidence for rule-first or form-first ordering.

### Gaps
- Comparative instruction studies (all four forms vs base-form-first) not found.

## 5. Handwriting, tracing, stroke order

### Takeaway
Best direct evidence: Wiley & Rapp (2021) with adult Arabic-naive learners favours handwriting over typing/viewing for letter writing and spelling, and faster letter naming; word reading differences not significant. Child studies (Longcamp 2005, James & Engelhardt 2012) support letter-perception benefits from handwriting; Seyll & Content 2021 suggests motor action may not be necessary. Digital tracing vs paper: not found.

### Cited Findings
- Wiley & Rapp 2021 [empirical study; adults]: handwriting group letter writing ~91% vs ~79% typing and ~65% visual (only vs visual significant); word spelling ~76% vs 62% typing (significant); word reading ~67/51/59% (n.s.); faster naming; only handwriting showed combined motor + symbolic effects. Caveats: small n (12/condition). — [PMC8641140](https://pmc.ncbi.nlm.nih.gov/articles/PMC8641140/)
- Longcamp et al. 2005: 3-5-year-olds who hand-copied 12 letters identified them better than those who typed. [empirical study; children, Latin] — [Scientific American summary](https://www.scientificamerican.com/article/the-science-of-handwriting/)
- James & Engelhardt 2012: preliterate 4-5-year-olds after tracing/drawing/typing; handwriting experience facilitated letter perception. [empirical study; children] — same summary above.
- Seyll & Content 2021: composing letters (visual analysis without graphomotor action) matched handwriting for recognition, both better than typing; a German study found no typing disadvantage. [empirical study; mixed] — [Frontiers 2021](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.726454/full)
- Stroke-order: no Arabic study found. Outline animations are not real stroke order (project AGENTS.md gotcha).

### Inferences
- Tracing/drawing activities (TracePad) are supported for letter learning/spelling in adult L2; unclear whether finger-on-screen equals pen; "visual-analysis" activities (building/composing letters from parts) are a defensible alternative per Seyll & Content.
- Real stroke-order animation: justified by pedagogy convention, not by direct evidence on recognition.

### Gaps
- Digital vs paper tracing for Arabic; stroke-order effects; transfer of handwriting benefit to reading (n.s. in the adult study).

## 6. Decoding to fluency; time; syllable drills, repeated reading

### Takeaway
No located study quantifies how long adult L2 learners need to read Arabic script fluently. Only the generic FSI classification (very hard language) and the finding that letter knowledge drives syllable/word fluency in children.

### Cited Findings
- FSI Category IV listing for Arabic: 88 weeks (2200 class hours) to professional proficiency overall (not script-specific); one aggregator says estimate assumes about half the time in-country (unverified); a DLI figure of 2200 hours over 64 weeks conflicts with 88 weeks. [expert consensus / institutional] — [State Dept archive](https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training)
- In children, letter knowledge (not visual attention span directly) predicted syllable and word reading fluency. [empirical study; native children] — [Ghandour 2025](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1628051/full)
- Wiley & Rapp: ~4 training sessions got naive adults to 20 letters with ~67% word reading in a controlled lab setting. [empirical study] — [PMC8641140](https://pmc.ncbi.nlm.nih.gov/articles/PMC8641140/)

### Inferences
- Script-only goals (signs/menus/names) are far narrower than FSI proficiency; a few weeks of daily practice for letter recognition is plausible but time-to-fluency numbers cannot be cited.

### Gaps
- No evidence located on syllable drills, phonics, or repeated reading effects in adult L2 Arabic; nothing on reading speeds of learners over time.

## 7. Transliteration / romanization as crutch

### Takeaway
No controlled evidence either way for script learning. Only descriptive/opinion sources.

### Cited Findings
- MSU-Iligan classroom study examines transliteration effect on pronunciation, reading accuracy and move to Arabic script; only partly visible, findings not seen. [empirical study; unverified] — [Al-Sinatuna](https://e-journal.uingusdur.ac.id/alsinatuna/article/download/16213/4048/37854)
- A Turkish-language paper argues a Latin-based script can shorten learning time for Latin-first-alphabet learners (opinion/argument; source not examined in depth). [expert consensus-ish] — [DergiPark](https://dergipark.org.tr/tr/download/article-file/1174742)
- Romanisation is lossy (many Arabic symbols map to the same Latin characters) — computing context, not human learners. [expert consensus] — [arXiv 2601.05776](https://arxiv.org/html/2601.05776v1)

### Inferences
- The "dependence" risk is plausible but unproven; a safe design is to show transliteration as optional/fading and to avoid it for letter/word reading tasks while keeping it for the survival-phrase track.

### Gaps
- No experimental study on transliteration help/hindrance for adult script learners.

## Implications for Harf Harf

Priority 1 (supported or low-risk)
1. Keep §2.5 (vowels early) and §2.3 (example before rule): consistent with L2 vowelization studies (two dissertations; small evidence). Add a fade stage: later reading-practice items should include partially voweled and unvoweled signage-style text, since real Abu Dhabi signs are mostly unvoweled; this is a design extrapolation, not an evidenced protocol. Possible conflict: CURRICULUM §4 section 7 reading practice relies on voweled text throughout (verify current content); suggest toggle/fade.
2. Treat letter knowledge as the key metric (LK predicts fluency in children): mastery-weighted recall of letter-in-position forms and dot-sibling discrimination; use a similarity matrix (AlJassmi & Perea) to build distractor sets (extends `pickDistractors`).
3. Keep handwriting/tracing (TracePad), and add "write from memory" prompts rather than only trace-over; Wiley & Rapp supports writing practice for spelling/naming. Do not overclaim reading transfer (n.s.). Real stroke-order animation (PLAN "Later") is lower priority than recall-writing tasks given no direct evidence.
4. Positional forms: continue teaching each letter inside real words in every position, with the explicit non-connector rule; add activities that penalise wrong-position forms (error-spotting), since wrong-position forms measurably slow readers.

Priority 2
5. Daily spaced-repetition queue (PLAN "Later"): fits because letter-knowledge accuracy is the bottleneck; no Arabic-specific SRS trial found, argument from general learning science.
6. Transliteration: keep it only in the speaking/phrase track; mark it as optional and hide-by-default in script lessons. No evidence of harm or benefit; this is a precautionary choice. Speaking track via transliteration (PLAN "Later") is not contradicted but untested.
7. Recorded native audio and Gulf mini-course: no evidence located in this scope; letter names in MSA vs diglossic colloquial names can confuse (Levin/Saiegh-Haddad), so label which letter-name variants are taught.

Potential conflicts to check
- Section 1 teaches vowels by lesson 5 while earlier lessons show voweled words; verify earlier words are actually readable (content audit rather than evidence issue).
- The "at most 3 new letters per lesson" limit and 12 shape-family order are reasonable but unsupported by comparative evidence; do not present them as research-backed.
- Completion threshold (70 percent accuracy) has no evidence base found.

Contradictions noted: 2024 Frontiers (no comprehension gain from vowels) vs York dissertation (comprehension gain); handwriting-motor hypothesis (James & Engelhardt) vs Seyll & Content (composition equals handwriting); DLI 64 weeks vs FSI 88 weeks.

Verification limits: many sources only seen as search-result abstracts; Taha, Khateeb, Abu-Rabia (full), Eviatar & Ibrahim and Handbook of Arabic Literacy chapters were not read directly.
