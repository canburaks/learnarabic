# Learning-science gaps for Harf Harf: cognitive load/multimedia, feedback, mastery, retrieval format, vocabulary coverage, TBLT, gamification

Method note (2026-12-10): about 30 searches and fetches. Many publisher and PubMed pages blocked automated fetching (403 or bot checks). Figures come from abstracts or search summaries, plus a few Crossref abstract fetches. They are NOT read from full texts. Where a number is secondhand or only a snippet, it is marked "(unverified number)". Evidence labels: [meta-analysis/RCT] [empirical study] [expert consensus] [practitioner/anecdote]. This file complements `learning_science.md` (spacing, interleaving, FSRS, explicit vs implicit, MALL, Duolingo studies, Lally), which is not repeated here.

## 1. Cognitive load theory, Mayer's multimedia principles, and working-memory limits (how many new items per lesson)

### Takeaway
Multimedia design principles have broad meta-analytic support, strongest for signaling, contiguity (related text and visuals close together), coherence, modality and segmenting. Design matters more for complex material and system-paced media than for self-paced pages. Working memory holds roughly 4 chunks (Cowan), which supports a small new-item cap. No source gives an evidence-derived "N new letters per lesson" number.

### Cited Findings
- Noetel et al. 2022 (Review of Educational Research 92(3):413-454) is an overview of 29 systematic reviews (1,189 studies, 78,177 participants). 11 design principles had significant positive effects on learning and 5 improved cognitive-load management. The largest benefits were for captioning second-language videos, temporal/spatial contiguity and signaling. Robust evidence also covered modality, animation, coherence (removing seductive details), segmentation, personalization, pedagogical agents and verbal redundancy. Good design mattered more for complex material and for system-paced formats (lectures) than for self-paced ones (websites). [meta-analysis, meta-meta] — [Crossref record](https://api.crossref.org/works/10.3102/00346543211052329); [ACU record](https://acuresearchbank.acu.edu.au/item/8zqy4/multimedia-design-for-learning-an-overview-of-reviews-with-meta-meta-analysis). The abstract does not name the 5 cognitive-load principles, and I could not retrieve per-principle g values.
- Mayer's own tallies of median effect sizes (d) from experiments (a search summary of Mayer's reviews, not a primary table): coherence 0.86 (18 of 19 tests), signaling 0.70 (26 of 28), redundancy 0.10 (8 of 12), segmenting 0.79 (10 of 10), pre-training 0.75 (13 of 16), modality 0.76 (53 of 61). Another secondary table lists segmenting 0.77 and coherence 0.86 (23 of 23), so the exact values vary by edition. Mayer treats d above 0.40 as educationally important. [expert consensus / narrative tally of experiments by the theory's author; unverified numbers] — [PMC7940870 as surfaced by search](https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870). I could not open the 2020 (3rd ed.) tables.
- A separate meta-analysis of 56 investigations found a significant segmenting effect, small to medium for retention and transfer. This is more modest than Mayer's medians. [meta-analysis, secondhand via search summary] — see the search summary link above. Treat Mayer's medians as optimistic, since they come from the theory's author and mostly short lab studies.
- Cowan 2001 (Behavioral and Brain Sciences 24:87-114): when rehearsal and chunking are controlled, working memory holds about 4 chunks, not Miller's 7 plus or minus 2. The limit is tied to the focus of attention. Whether it is a capacity or a time limit remains debated. [expert consensus, target article with commentary] — [Cambridge](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496); [PubMed](https://pubmed.ncbi.nlm.nih.gov/11515286/)
- Generation effect: Bertsch, Pesta, Wiscott & McDaniel 2007 (Memory & Cognition 35:201-210) pooled 86 studies and 445 effect sizes and found d about 0.40 for generated over read items. Cued recall showed the largest effect (d = 0.55) and free recall the smallest. McCurdy et al. 2020 (126 articles, 310 experiments) found that generation constraint moderates the effect size. [meta-analysis] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/17645161/); [McCurdy 2020](https://link.springer.com/10.3758/s13423-020-01762-3)

### Inferences
- Cowan's 4 chunks fits a cap of about 3-4 new items at a time. A letter plus its four forms, name, sound and a word example is more than one chunk for a beginner, so "3 letters" is already about 9-12 elements. The cap of 3 is defensible and is not too low. This is an inference, not a tested parameter.
- Signaling and contiguity are cheap for Arabic: colour or highlight the letter inside the word, and show the form label next to the shape, not in a separate panel. Harf Harf's existing `form-color` supports signaling.
- Coherence argues against decorative animation or seductive details in letter lessons. The glyph-outline animation is justified only if it shows shape construction.
- Pre-training (learn names and shapes of components before the dynamic content) supports teaching letters in isolation first, then positional forms, then words. This matches the current order.
- Generation effect supports asking the learner to produce or choose the form before showing it (see section 4).

### Gaps
- No primary-source per-principle g values from Noetel 2022 or Mayer's 3rd edition tables. No study of cognitive load for script learning. No tested "items per lesson" optimum for L2 script.

## 2. Corrective feedback and computer-based feedback

### Takeaway
Corrective feedback has a medium positive effect in L2 research. In computer-based learning, elaborated feedback (explanation or hint) beats knowing only right or wrong, which is near zero. Evidence on immediate vs delayed feedback is inconsistent. L2 evidence mostly concerns oral or written output feedback, so transfer to tap-the-letter activities is by analogy.

### Cited Findings
- Van der Kleij, Feskens & Eggen 2015 (Review of Educational Research 85(4):475-511): 40 studies, 70 effect sizes. Elaborated feedback d = 0.49, correct-response feedback d = 0.32, knowledge-of-result (right/wrong only) d = 0.05. Elaborated feedback helped most for higher-order outcomes. Effects were larger in mathematics than in languages and smaller for delayed feedback. No significant interaction between timing and learning level, although immediate feedback looked slightly better for lower-order learning. [meta-analysis] — [Crossref abstract summary](https://api.crossref.org/works/10.3102/0034654314564881); [secondary summary](https://hechingerreport.org/?p=19331). The lead author cautioned against generalising to classrooms.
- Li 2010 (Language Learning 60(2):309-365): 33 primary studies (22 published, 11 dissertations). There was a medium overall effect for corrective feedback, maintained over time. Implicit feedback was better maintained than explicit. Lab studies showed larger effects than classroom studies, shorter treatments larger than longer, foreign-language contexts larger than second-language contexts, and published studies were not larger than dissertations. [meta-analysis] — [Crossref abstract summary](https://api.crossref.org/works/10.1111/j.1467-9922.2010.00561.x). The exact d values were not retrieved.
- Lyster & Saito 2010 (SSLA 32:265-302): 15 classroom studies, N = 827. Corrective feedback had significant, durable effects. Prompts (which push learners to self-correct) beat recasts and the effect was clearest on free constructed-response measures. Younger learners benefited more than older. A later commentary describes the sizes as medium for recasts and large for prompts (exact d not retrieved). [meta-analysis] — [Crossref abstract summary](https://api.crossref.org/works/10.1017/S0272263109990520); [later commentary via search](https://escholarship.mcgill.ca/downloads/6w924g64b)
- Adesope et al. 2017: findings on feedback in practice testing were inconsistent across studies. [meta-analysis, secondhand] — [WSU PDF](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)

### Contradictions
- Li 2010 found implicit feedback better maintained than explicit and shorter treatments larger; Lyster & Saito found longer treatments at least as large, and prompts (more explicit than recasts) stronger. Both are oral CF, so the conflict is partly about definitions.
- A secondary summary says immediate feedback was better for lower-order learning and delayed better for higher-order, while the primary abstract reports no significant interaction. Prefer the abstract (no reliable timing effect).

### Inferences
- For Harf Harf, "elaborated" means: after a wrong tap, say why (for example "ب has one dot below; you chose ن, whose dot is above") and show the correct form beside the chosen one. A plain red/green mark is the weakest design (d about 0.05). Always showing the correct answer after an error is at least d about 0.32.
- Because Lyster & Saito favour prompts over giving the answer, a good pattern is a second try with a hint before revealing the answer, for letter production tasks.
- Immediate feedback is appropriate for novice letter recognition (lower-order learning).

### Gaps
- No feedback study in script learning or adult Arabic L2. Timing effects for computer-based L2 are unclear. No d values retrieved from Li or Lyster & Saito.

## 3. Mastery learning thresholds and successive relearning

### Takeaway
Mastery learning improves exam performance (about half an SD in reviews), and the field uses 80-90% as a normal criterion. I found no meta-analytic evidence that 90% beats 80%. One small classroom study found no gain from 90% and less efficient study. For retention, repeated successful retrieval over sessions matters more than a single-session accuracy cutoff.

### Cited Findings
- Kulik, Kulik & Bangert-Drowns 1990 (Review of Educational Research 60(2):265-299): 108 controlled evaluations. Mastery programs improved exam performance in colleges, high schools and upper elementary grades. Benefits seemed greater for weaker students. Self-paced formats often lowered course completion in college courses. Results varied by procedure, design and content. Students liked the content more, but time on task may have increased. [meta-analysis] — [Crossref abstract summary](https://api.crossref.org/works/10.3102/00346543060002265). A mean effect of about 0.52 SD is reported by secondary sources (and 0.52/0.54 for the 1986 review of pre-college/college), unverified for the 1990 paper — [Slavin 1987](https://Www.Gwern.net/doc/psychology/1987-slavin.pdf).
- Slavin 1987 notes mastery criteria are usually set at 80-90% correct. Bloom's original predictions assumed high performance standards. [expert consensus] — same Slavin link.
- A single classroom comparison (D'Albro, via thesis abstracts) of 80% fixed, 90% fixed and ascending criteria found no achievement gain from the higher criterion, and 90% made study scheduling less efficient. [empirical study, small, secondhand] — [MSU thesis](https://d.lib.msu.edu/etd/25195/FULL_TEXT/view)
- Rawson, Dunlosky & Sciartelli 2013 (successive relearning): recalling items to a criterion of 3 correct recalls in the initial session beat 1 correct recall at a one-week test, but the advantage disappeared once students had done three relearning sessions. Each additional relearning session raised retention. Other work finds higher criterion levels help but with diminishing returns. [empirical study] — [Springer](https://link.springer.com/article/10.3758/s13423-013-0434-z); [search summary](https://journals.sagepub.com/doi/full/10.1177/09637214221100484). I did not confirm the exact criterion details from full text.

### Inferences
- The 70% lesson-completion gate is lower than the 80-90% tradition but there is no evidence that 90% is better than 80%. 80% is a defensible target.
- The more important parameter is retention criterion: an item counts as learned only after about 3 correct retrievals, with relearning on later days.

### Gaps
- No evidence on the criterion level for recognition tasks specifically, nor for gamified apps. Kulik 1990 criterion moderator analysis not retrieved.

## 4. Retrieval practice: recall vs recognition

### Takeaway
Testing beats restudy (about d = 0.5). Multiple-choice quizzing does produce testing effects, and several studies find short-answer and multiple-choice about equal after reading. However, one meta-analysis summary says recall formats give bigger effects than recognition, so production should be mixed in. The evidence is mixed and mostly not L2 script.

### Cited Findings
- Rowland 2014 (Psychological Bulletin 140(6):1432-1463): testing vs restudy, 61 studies per secondary coverage, overall d about 0.50 (unverified number from a secondary source). Effects were greater for recall than for recognition tasks (secondhand); recall tests produced larger effects when feedback was given (not verified). Limited support for semantic-elaboration accounts. [meta-analysis, abstract not retrievable] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/25150680/); [Crossref metadata](https://api.crossref.org/works/10.1037/a0037559)
- Adesope, Trevisan & Sundararajan 2017 (Review of Educational Research 87(3):659-701): 118 articles, 272 independent effect sizes, 15,472 participants. Practice tests beat restudy, practice, filler and no-instruction conditions. Effects were moderated by test features, participants, outcomes and methods. A secondary summary says multiple-choice was the most effective single format, which I could not verify against the paper. [meta-analysis] — [WSU](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/); [Crossref](https://api.crossref.org/works/10.3102/0034654316689306); [format claim, Edmentum](https://edmentum.com/articles/5-proven-ways-to-get-the-most-out-of-practice-testing)
- Smith & Karpicke 2014 (Memory 22:784-802): short-answer, multiple-choice and hybrid retrieval practice after reading were about equally effective across three experiments, and all beat a control. When initial short-answer success was raised (Experiment 4), short-answer and hybrid beat multiple-choice. [empirical study, 4 experiments] — [Purdue PDF](https://learninglab.psych.purdue.edu/downloads/2014/2014_Smith_Karpicke_Memory.pdf); [Learning Scientists](https://www.learningscientists.org/learning-scientists-podcast/2017/9/20/episode-3-bite-size-research-on-retrieval-practice-formats)
- Little & Bjork: multiple-choice questions with plausible wrong answers ("competitive alternatives") also help learners later answer related but untested questions, by triggering retrieval of information about the wrong options. [empirical study] — [Bjork Lab PDF](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2017/01/LittleBjorkMC2014.pdf)
- Dunlosky 2013 and Karpicke & Roediger 2008 are covered or listed as background in the earlier notes. I did not fetch Karpicke & Roediger 2008 here.

### Contradictions
- Smith & Karpicke (formats equal) and Little & Bjork (MC works if lures are competitive) vs the Rowland secondary claim (recall > recognition). Reconciliation: format effects are modest and depend on initial retrieval success and lure quality.

### Inferences
- Multiple-choice is acceptable as the main format for letter recognition if distractors are visually confusable (dot twins), which Harf Harf already does via `pickDistractors`. Easy, non-competitive lures weaken the effect.
- For forms and spelling, add production tasks (tracing, typing the letter, ordering letters) because recall tasks seem to give larger effects and the generation effect adds about 0.4 SD. A hybrid (attempt first, then see options) is cheap.

### Gaps
- No L2-script-specific MC vs recall study. No primary-source recall/recognition d values from Rowland (blocked). Webb et al. 2020 and Karpicke & Roediger 2008 not read.

## 5. Vocabulary coverage for Arabic

### Takeaway
No Arabic coverage figures for Buckwalter & Parkinson were found. English benchmarks are 95% (about 3,000-5,000 families) and 98% (8,000-9,000 families for written text). The Arabic studies argue those numbers cannot be carried over directly. Survival Arabic needs a situational list, not a general frequency list.

### Cited Findings
- Buckwalter & Parkinson 2011 (Routledge): 5,000 entries from a 30-million-word corpus of written and spoken Arabic, with genre and dialect distribution data. I found no coverage percentages. [practitioner resource] — [Routledge](https://www.routledge.com/A-Frequency-Dictionary-of-Arabic-Core-Vocabulary-for-Learners/Buckwalter-Parkinson/p/book/9780415444347)
- Nation 2006: 98% coverage needs 8,000-9,000 word families for written text and 6,000-7,000 for spoken text; 14 lists of 1,000 families from the BNC were used. Van Zeeland & Schmitt 2012 suggest 95% may suffice for listening, reachable with 2,000-3,000 families. [empirical study, English] — [Nation 2006 PDF](https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf); [replication](https://www.cambridge.org/core/journals/language-teaching/article/how-much-vocabulary-is-needed-to-use-english-replication-of-van-zeeland-schmitt-2012-nation-2006-and-cobb-2007/1D217A56A2E0056E67802A6A8360FDDE)
- Masrai & Milton 2016: Zipf's law predicts the frequency-coverage relationship in Arabic roughly as in English and Greek, but not French. Milton & Masrai 2019 argue English-based conclusions do not carry over to Arabic because of root-and-pattern word formation. [empirical study] — [Swansea records](https://cronfa.swansea.ac.uk/Record/cronfa31587/Details); [Cronfa PDF](https://cronfa.swan.ac.uk/Record/cronfa31587/Download/31587__17862__2d63b703d547413eb953ae409fc9ab79.pdf)
- Earlier notes already report Milton 2016 (about 9,000 lemmas for 95% of web text) and media-text lists (about 2,600-3,500 lemmas for 95%).
- I did not find Nation's four strands or learning-burden source in this pass.

### Inferences
- A script course teaches decoding, not coverage. Choose words that are frequent in the situations the learner will meet (signs, menus, taxi, shop, forms) and short in letter count, and report coverage only for those domains.

### Gaps
- Buckwalter & Parkinson coverage tables not found. Nation's four strands/learning burden not sourced. No coverage data for Gulf signage or menus.

## 6. Task-based language teaching

### Takeaway
TBLT has a large reported effect in the Bryfonski & McKay meta-analysis (d = 0.93), but a 2025 reanalysis found a smaller effect (g = 0.61) and criticised the original methods. Evidence is for instructed classroom learners, not apps or Arabic.

### Cited Findings
- Bryfonski & McKay 2019 (Language Teaching Research 23(5):603-632): 52 studies, d = 0.93 for long-term TBLT implementation on a variety of outcomes. [meta-analysis] — [SAGE](https://journals.sagepub.com/doi/pdf/10.1177/1362168819869147); [search summary](https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........80e168d3ba3c7fa4b4a8a6cbbae83b83)
- Xuan, Cheung & Liu 2025 technical comment (Language Teaching Research): a more modest g = 0.61, criticising loose inclusion criteria, oversimplified effect-size calculation and neglected moderators. Boers, Bryfonski, Faez & McKay 2021 (SSLA) use the TBLT meta-analysis as one case study for cautious interpretation, noting few studies empirically assess task-based approaches. [critique] — [Cambridge](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/call-for-cautious-interpretation-of-metaanalytic-reviews/76C39A1C16E34AEA928E69FF89F69E72); [De Gruyter](https://www.degruyterbrill.com/document/doi/10.1515/iral-2024-0219/pdf)

### Inferences
- Treat TBLT as plausible for survival transactions (order food, ask a taxi fare) but not as proven for self-study apps. Keep it to scripted role-play with feedback, after the script is decoded.

### Gaps
- No TBLT study for Arabic or for app delivery.

## 7. Motivation and gamification

### Takeaway
Gamification has small positive effects on cognitive (g = 0.49), motivational (0.36) and behavioural (0.25) outcomes in the general learning literature, with weaker robustness for the last two. A language-specific systematic review (not a meta-analysis) reports frequent gains with short-lived effects and competition drawbacks. Streak evidence is mostly corporate or non-language.

### Cited Findings
- Sailer & Homner 2020 (Educational Psychology Review 32:77-112): cognitive g = 0.49 (95% CI 0.30-0.69; 19 studies), motivational g = 0.36 (CI 0.18-0.54; 16 studies), behavioural g = 0.25 (CI 0.04-0.46; 9 studies). The cognitive effect held in high-rigor studies; motivational and behavioural effects did not hold up as consistently. Game fiction and social interaction moderated behavioural outcomes. [meta-analysis] — [Augsburg repository](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056); [Springer](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- Zhang & Hasim 2023 (Frontiers in Psychology 13): a systematic review of 40 EFL/ESL studies, NOT a meta-analysis, so no pooled effect size. It reports frequent gains in motivation, engagement, vocabulary and grammar, plus drawbacks: technical problems, short-lived positive effects and negative effects of competition. [systematic review] — [Frontiers](https://frontiersin.org/articles/10.3389/fpsyg.2022.1030790/pdf); [summary](https://knova.um.edu.my/research_publications_2021_2025/2251/)
- A meta-analysis of South Korean gamified EFL studies found a medium effect (g = 0.517; 11 cases, 610 participants), as surfaced by search (unverified details). [meta-analysis, narrow] — see Zhang & Hasim search result list.
- Streaks: Duolingo claims 7-day-streak users are 3.6 times more likely to complete the course (correlational, company data). An INSEAD summary of seven experiments (over 4,000 participants, non-language) found visible streaks increase later engagement, and the effect diminished when participants could repair a streak. A commentary reports users sometimes treat a lost streak as an exit point. [practitioner/anecdote and empirical, non-language] — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit); [INSEAD](https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-key-keeping-them-alive); [commentary](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4)
- Loss aversion (losses weigh roughly twice gains) is cited in design commentary, not tested on language-learning apps. [practitioner/anecdote] — [Mobbin](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs.md)
- Lally 2010 (in the earlier notes): one missed day did not materially affect habit formation.

### Contradictions
- INSEAD says repair options weaken the streak effect; Lally and Duolingo's own freeze rationale support forgiveness. Engagement and learning/wellbeing may point in opposite directions.

### Inferences
- Self-determination theory (autonomy, competence, relatedness) predicts that controlling mechanics (loss threats) undermine intrinsic motivation, while visible competence feedback (mastered letters, progress) supports it. This is theory; I found no SDT-measured study of language apps (no source found for Deci & Ryan applied here).
- Gamification evidence is strongest for cognitive outcomes, so tie rewards to mastery (retrieval success), not to time spent.

### Gaps
- No SDT-specific language-app study found. No evidence on adult migrants. No Duolingo-independent streak RCT. Zhang & Hasim is not a meta-analysis despite the brief's wording.

## Implications for Harf Harf

Current design (from the brief): at most 3 new letters per lesson, learn, check, practise, 70% to complete, Leitner mastery, mostly multiple choice.

1. **New-item cap.** Keep at most 3 new letters per lesson (consistent with Cowan's about 4 chunks; no evidence for an exact optimum). Place review items before new items in each session, and cap total new elements (letters, forms, words) at about 5-7 per session. This is an inference to be tested with completion and error data.
2. **Mastery criterion.** Keep 70% as a "move on" gate if motivation matters, but 80% is better supported by the mastery-learning tradition; I found no evidence that 90% adds value. Define "learned" by successive relearning: about 3 correct retrievals, on at least 2 separate days (Rawson et al.). This is a conflict with the current lesson-level 70% if it also marks items mastered. Do not mark items mastered from a single session.
3. **Feedback design.** Replace right/wrong-only feedback (d about 0.05) with elaborated feedback (about 0.49): show the correct form, name the distinguishing feature (dot count and position, connection shape), and show the chosen wrong letter for comparison. Immediate feedback for recognition; allow one hinted retry for production before revealing. Conflict: any activity that only flashes correct/incorrect.
4. **Recall vs recognition mix.** Keep multiple choice with confusable lures (Smith & Karpicke: formats about equal when initial success is similar; Little & Bjork: competitive lures matter). Add production or cued-recall activities (tracing, typing from transliteration, ordering letters in a word) for about one-third of practice items once an item passes recognition, because recall tends to give larger effects and the generation effect is about 0.4 SD. Conflict: the "mostly multiple-choice" design is acceptable for introduction but should not be the only retrieval mode in review.
5. **Multimedia design.** Use signaling (colour the target letter in the word), keep text next to the shape (contiguity), avoid decorative animation (coherence), segment lessons into learner-paced steps (already done), and use pre-training order: isolated letter, then forms, then words. Treat the stroke-order-like animation as optional. Do not rely on Mayer's medians as guarantees (author-reported, optimistic).
6. **Vocabulary selection.** Choose words by situational frequency (signs, menus, transport, forms) not general coverage; English coverage rules (95%/98%) do not transfer to Arabic cleanly, and I found no Buckwalter & Parkinson coverage numbers.
7. **TBLT.** Reserve task-style survival dialogues for after the script is decoded; present effect (d = 0.93, reanalysis g = 0.61) as classroom-based and contested.
8. **Gamification do/don't.** Do: reward mastery and retrieval success, show competence progress, use forgiving streaks with freezes or weekly goals, keep social and competitive features optional. Don't: use punitive loss framing, reward time-on-app, or add leaderboards by default (competition was a reported drawback). Conflict: any hard-reset streak. Expect small effects (g about 0.25-0.49).
9. **Evidence quality warning.** Several effect sizes above are from abstracts or secondary summaries and were not checked against full texts (Rowland d, Mayer medians, Kulik mean, Li and Lyster-Saito d values). Verify before quoting numbers in any public claim.
