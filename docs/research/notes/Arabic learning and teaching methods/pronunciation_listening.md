# Arabic pronunciation and listening instruction for adult beginners, with web-app delivery (Harf Harf)

Research date: 2026-12-10. About 17 tool calls. Evidence labels: [meta-analysis/RCT] | [empirical study] | [expert consensus] | [practitioner/anecdote] | [vendor doc].

Verification caveat for the report writer: the Cambridge (SSLA, Applied Psycholinguistics, ReCALL) full texts returned HTTP 403, so effect sizes below come from search snippets only. Where a pooled figure was not visible I say so rather than guess. Items marked "(background knowledge, unverified this session)" were NOT checked against a source and are listed under Gaps, not as findings.

---

## Q1. Which Arabic phonemes are hardest for adult L2 learners (any L1, especially Turkish)?

### Takeaway
Emphatics (ص ض ط ظ) are the best-documented difficulty: they are perceived and produced poorly across L1s, and pharyngeals are commonly replaced by glottals. I found no study of Turkish-L1 learners of Arabic. Turkish lacks pharyngeals and emphatics, so the general L2 findings probably apply, but that is an inference.

### Cited Findings
- Binasfour, Setter and Aslan (2017) tested 38 learners and found that /sˤ, ðˤ, dˤ, tˤ/ caused considerable perception and production difficulty. [empirical study] — [Reading CentAUR](https://centaur.reading.ac.uk/74891/)
- Binasfour's 2018 Reading PhD calls emphatics the sounds considered most difficult for L2 learners of Arabic. It compared traditional instruction (repetition, minimal pairs, reading aloud) with Praat-based visual feedback and found no significant difference between the methods. [empirical study] — [Reading CentAUR](https://centaur.reading.ac.uk/id/eprint/84813)
- English-speaking learners (El Haimeur, JALTA) scored about 61.6% on perception and about 40.2% on production, and the two were strongly correlated. /tˤ/ and /ðˤ/ stayed problematic, while /dˤ/ was acquired better. [empirical study] — [JALTA](https://scholarworks.iu.edu/iupjournals/index.php/jalta/article/view/7834)
- A Jordanian study reports that learners consciously or unconsciously replace pharyngeals with glottals (the closest L1 sounds) and non-emphatic /t/ for /tˤ/. [empirical study] — [IJAL UPI](https://ejournal.upi.edu/index.php/IJAL/article/download/26143/20551)
- Acoustic study of American learners (Aldamen and Al-Deaibes 2023): VOT was comparable to native speakers', but vowel formants differed in emphatic contexts. This points to the vowel colouring cue (emphasis spreading to neighbouring vowels) being learned late. [empirical study] — [PMC9932739](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9932739/)
- A 2025 Romano-arabica comparison of four task types suggests articulatory and controlled activities mainly improve perception, while guided and communicative activities mainly improve pronunciation. This is a snippet-level finding and I did not read the design. [empirical study] — [Romano-arabica](https://journals.unibuc.ro/index.php/roar/ro/article/view/1125)
- One paper recommends a graduated order from easy to difficult sounds, with emphatics after plain consonants. [expert consensus] — [IJAL UPI](https://ejournal.upi.edu/index.php/IJAL/article/download/26143/20551)
- Amazon Polly's own Gulf (Hala) phoneme table lists pharyngealised vowels (ɑˤ, iˤ, uˤ, long versions) and pharyngealised /lˤ/ in "Allah", confirming that emphasis colours vowels in Gulf speech. It also lists /g/ for ق (قال) and /ʒ/ for ج in a loanword, i.e. Gulf realisations differ from MSA. [vendor doc] — [AWS Polly ar-AE](https://docs.aws.amazon.com/en_en/polly/latest/dg/ph-table-arabic-gulf.html)

### Inferences
- Turkish speakers should find ع ح (pharyngeals), the uvular ق خ غ, and the four emphatics hardest. Turkish has /h/ and /x/-like allophones only in loans, and has no emphasis contrast, so expect ح→ه, ع→ء/silence, ق→ك, ص→س, ط→ت. This is not Turkish-specific evidence.
- Because Gulf speakers realise ق as [g] and ج as [j] or [ʒ] in many words, Turkish learners targeting Abu Dhabi will meet both MSA and Gulf values, so "MSA vs Gulf" labelling needs to cover sound as well as vocabulary.
- Recognition (perception) comes before production and is the more tractable target for a web app. Production accuracy trails perception by about 20 points in the English-L1 sample.

### Gaps
- No Turkish-L1 perception or production study of Arabic was found (searches returned Arabic-L1 learners of Turkish, which is the reverse direction). Persian-L1 data not found.
- No source ranking ث ذ, ء, vowel length, or gemination difficulty for adult learners. Background knowledge (unverified): gemination and vowel length are phonemic in Arabic, and Turkish has weak or limited length contrasts. This needs a source.
- Acquisition figures for ع ح خ غ ق were not found beyond the pooled "emphatic and pharyngeal" papers.

---

## Q2. HVPT: evidence, application to Arabic minimal pairs, transfer to production

### Takeaway
HVPT (multiple talkers, multiple phonetic contexts, corrective feedback) is the best-supported perceptual training method, with two recent meta-analyses. Transfer to production exists only partially, so listening drills should come with a production step and not replace it.

### Cited Findings
- Canonical HVPT has three features: talker variability, phonetic-context variability, and corrective feedback. Thomson (2018) argues it has not reached classrooms because most studies sit in technical phonetics journals. [expert consensus] — as quoted in search summary of [Uchihara, Karas and Thomson, Cambridge](https://www.cambridge.org/core/product/E38D8F5CE65DC708137B0E95F97C6BC7)
- Uchihara, Karas and Thomson (SSLA, 2025) pooled 79 studies and concluded the findings give "compelling evidence" of HVPT efficacy for L2 perception. Moderators tested include L2 experience, response labels, training task, test task, total training time, target phones and number of talkers. Pooled g not visible to me. [meta-analysis/RCT] — [SSLA core reader](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/high-variability-phonetic-training-hvpt-a-metaanalysis-of-l2-perceptual-training-studies/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader)
- Uchihara, Karas and Thomson (Applied Psycholinguistics, 2024) pooled 31 studies (43 effect sizes, Hedges' g) on perception-to-production transfer. They report partial support for a perception-production link, with age and learning context, provision of phonetic information, and training duration as moderators. A pooled production g was not visible to me. [meta-analysis/RCT] — [Applied Psycholinguistics](https://www.cambridge.org/core/product/E38D8F5CE65DC708137B0E95F97C6BC7/core-reader)
- An earlier Uchihara et al. (2021) study, cited in the 2024 paper, reported large immediate perceptual gains (g = 0.96 and 0.97). [meta-analysis/RCT] — [same Applied Psycholinguistics page](https://www.cambridge.org/core/product/E38D8F5CE65DC708137B0E95F97C6BC7)
- Talker-variability meta-analysis (Zhang et al. 2021): small summary effect (g = 0.46, 95% CI [0.08, 0.84]) for immediate outcomes, and results are mixed on whether multiple talkers beat a single talker. [meta-analysis/RCT] — [JSLHR 2021](https://pubs.asha.org/doi/10.1044/2021_JSLHR-21-00181)
- A 2025 JSLHR meta-analysis on L2 phonetic training in general reports d = 0.762, with perceptual training showing larger effects than production training or combined training. [meta-analysis/RCT] — [JSLHR 2024](https://pubs.asha.org/doi/abs/10.1044/2024_JSLHR-24-00432?af=R)
- Training with Praat visual feedback on Arabic emphatics did not beat traditional instruction. [empirical study] — [Reading CentAUR](https://centaur.reading.ac.uk/id/eprint/84813)

### Inferences
- A web app can implement HVPT cheaply: 4+ voices (mix of male/female, MSA and Gulf, TTS and human), many words per contrast, immediate right/wrong feedback. The corrective feedback requirement matches the existing activity shell.
- A minimal-pair list for Arabic (see Implications) should vary position (initial, medial, final), vowel context and talker.
- Because talker-variability gains are mixed, do not delay shipping until there are many voices. Variety of words and contexts is likely the more important lever. This is an inference from the mixed talker result.

### Gaps
- No HVPT study on Arabic contrasts specifically was found in this pass. Barriuso and Hayes-Harb were not retrieved.
- Pooled g for the 79-study perception meta-analysis and the production meta-analysis were not read (403). The report writer should state these as unverified or fetch from an open copy.
- No evidence found on whether L1-specific (Turkish) contrast selection changes outcomes.

---

## Q3. Explicit articulatory instruction, mnemonics, emphasis spreading

### Takeaway
Evidence for articulatory or visual-feedback instruction on Arabic is thin and not clearly better than repetition and minimal pairs. A description of place plus a Turkish anchor is low cost, but should not be relied on alone.

### Cited Findings
- Praat visual feedback was no better than traditional repetition and minimal-pair instruction for emphatics. [empirical study] — [Reading CentAUR](https://centaur.reading.ac.uk/id/eprint/84813)
- Learners' limited grasp of how emphatics differ from plain consonants was named as one cause of difficulty. [empirical study] — [Reading CentAUR](https://centaur.reading.ac.uk/74891/)
- Vowel formants in emphatic contexts are where American learners differ most from natives, which suggests the emphasis cue sits on the vowel. [empirical study] — [PMC9932739](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9932739/)

### Inferences
- Teaching "listen to the vowel next to the letter: darker, deeper, further back" is consistent with the formant finding and gives recognisable cues to Turkish learners. The pedagogic effect is not tested in anything I found.
- Mnemonics and Turkish anchors are untested in this search.

### Gaps
- No ultrasound or video-articulation study on Arabic was found. No evidence on mnemonics for Arabic sounds.
- No source for the explicit "emphasis spreads" teaching rule improving recognition.

---

## Q4. Linking sound and symbol; does audio while learning letters help?

### Takeaway
No Arabic-specific study on audio-plus-letter script learning was retrieved. Treat audio as a design assumption, not an evidenced gain.

### Cited Findings
- None retrieved with a verifiable URL for Arabic phonics, grapheme-phoneme pairing, or audio-with-letter learning.

### Inferences
- The existing step player already pairs letters with Turkish anchors. Adding audio on every letter card and example word is cheap and low risk.

### Gaps
- Entire question unresearched this pass (call budget). Needs a search for Arabic script learning with audio (e.g. Arabic orthography learners, dual-coding, vowelised text), Thomson/Derwing on spelling-pronunciation mapping.

---

## Q5. Listening comprehension: dialect vs MSA, speech rate, authentic vs scripted

### Takeaway
Not covered by retrieved sources, except that Gulf realisations differ audibly from MSA, which supports labelling audio by variety.

### Cited Findings
- Gulf TTS phoneme inventory includes [g] for ق (قال /gaːl/), lax short vowels /ɪ ʊ/, and /e: o:/ type long vowels (إيش /eːʃ/, لون /loːn/ in the table). [vendor doc] — [AWS Polly ar-AE](https://docs.aws.amazon.com/en_en/polly/latest/dg/ph-table-arabic-gulf.html)

### Inferences
- A beginner who studies MSA citation forms will hear Gulf speech with different ق/ج values and different vowels. Tag every audio clip MSA or Gulf.

### Gaps
- No studies on speech rate, authentic vs scripted audio, or dialect-first vs MSA-first ordering were retrieved.

---

## Q6. Speech technology state (as of Dec 2026): TTS, ASR, pronunciation assessment

### Takeaway
There is usable neural TTS for Emirati (Azure ar-AE Fatima/Hamdan, Polly ar-AE Hala, ElevenLabs Gulf voices), but Azure pronunciation assessment does not cover ar-AE (only ar-EG, ar-SA). Browser Web Speech API voices for Arabic are an unreliable base, and open ASR is weak on Gulf dialect, so automatic feedback is not ready as a core feature.

### Cited Findings
**TTS**
- Azure language-support page (Learn): ar-AE has two standard neural voices, `ar-AE-FatimaNeural` (F) and `ar-AE-HamdanNeural` (M). Visemes are available for all Arabic locales. Professional-voice custom TTS is available for ar-AE, ar-EG, ar-OM, ar-SA, ar-SY, ar-TN. [vendor doc] — [Azure language support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment)
- Microsoft's December 2024 post reports a 78% reduction in word-level pronunciation errors from automatic diacritic prediction, live for ar-SA and ar-EG voices (not stated for ar-AE). Input is expected to be unvocalised text, with the model predicting diacritics. [vendor doc] — [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/azure-ai-voices-in-arabic-improved-pronunciation/4360306)
- Amazon Polly Gulf Arabic: voice Hala, locale ar-AE, with a published IPA/X-SAMPA table showing Gulf-specific phonemes (see Q1). Polly's table itself says Hala. The prompt's "Zayd" is not confirmed by that page (I saw only Hala). [vendor doc] — [AWS Polly ar-AE](https://docs.aws.amazon.com/en_en/polly/latest/dg/ph-table-arabic-gulf.html)
- ElevenLabs: Salesforce's catalog lists Gulf/Emirati personas (e.g. Amira, Latifa, Rashid, Sultan) on ElevenLabs v3 Conversational and Flash v2.5, but I found no ElevenLabs first-party statement of Emirati support. ElevenLabs's own pages disagree on language count (90+ vs 70+). [practitioner/anecdote] — [Salesforce voice catalog v3](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog-v3-conversational.html); [ElevenLabs Arabic](https://elevenlabs.io/text-to-speech/arabic)
- Google Cloud Arabic voices: not verified this session.

**Web Speech API / OS voices**
- Browser support for speechSynthesis is broad (Chrome 33, Edge 14, Firefox 49, Safari 7). Voice availability depends on OS. [vendor doc] — [caniuse](https://caniuse.com/speech-synthesis)
- Readium's compatibility notes: Chrome desktop ships 19 Google voices across 15 languages (online-only, 14-second utterance bug); Safari/iOS hides downloadable voices from the API and reports all voices as default; Windows "natural" voices are exposed only in Edge; Firefox for Android has no synthesis; Edge on Android returns an empty list. The page does not mention Arabic voices at all. [practitioner/anecdote] — [Readium WebSpeech notes](https://readium.org/speech/docs/WebSpeech.html)
- Contradiction/uncertainty: no source gave a per-platform ar-SA, ar-AE or ar-EG availability matrix. A W3C list post reports no way to make the Web Speech API pronounce certain Arabic letters correctly. [practitioner/anecdote] — [W3C public-webapps](https://lists.w3.org/Archives/Public/public-webapps/2023AprJun/0006.html)

**Pronunciation assessment**
- Azure pronunciation assessment supports 33 locales. Arabic entries are `ar-EG` and `ar-SA` only. ar-AE is absent. Phoneme names are available only for en-US (IPA) and en-US/zh-CN (SAPI), so Arabic gets word/accuracy/fluency scores, with phoneme scores but no phoneme labels. Pricing is the same as speech-to-text. [vendor doc] — [Azure language support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment); [Azure how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment) (updated 2026-11-30)
- Speechace and ELSA Arabic support: not verified (assume no).

**Open models**
- Whisper-large-v3: 15.1% WER on Common Voice 15 Arabic and 9.6% on FLEURS (mostly MSA). Dialect-heavy sets are much worse: Almieyar multi-dialect benchmark reports Whisper-large-v3 at 49.5% WER / 29.0% CER across dialects, with Gulf easier than average (Voxtral 35.7%, GPT-4o-transcribe 36.4% WER). On Emirati data, MMS did best after adaptation in an ICNLSP 2025 comparison. A Sudanese-Arabic paper warns that dialect WERs are not comparable across papers because of normalisation differences. [empirical study] — [Almieyar arXiv](https://arxiv.org/pdf/2609.35564); [ICNLSP 2025](https://aclanthology.org/2025.icnlsp-1.5.pdf); [arXiv 2603.08125](https://arxiv.org/pdf/2603.08125); [Sudanese WER paper](https://arxiv.org/pdf/2611.35185)
- Note: I did not open the Whisper baseline source directly; the 15.1%/9.6% figures came via a search summary.

### Inferences
- For a Gulf-focused course the best-supported neural TTS options are Azure ar-AE (Fatima/Hamdan) and Polly Hala. Both are cheap compared with recording studios, but still synthetic and unreviewed by Arabic speakers, so the audio needs native review.
- Azure pronunciation assessment could be tried with ar-SA (MSA-ish) as a proxy for MSA items, but not for Gulf; its accuracy on beginner learner speech is unproven in what I found.
- Recognising a learner's attempt at a single word with Whisper or similar is likely too noisy for beginner Arabic with a Turkish accent. No data found on L2-accented Arabic ASR.

### Gaps
- Google Cloud Arabic TTS voices, Chirp, Gemini TTS, and AWS Polly "Zayd" not verified.
- Per-platform Arabic voice availability matrix not found. Must be tested empirically on real devices.
- Any Azure pricing and ElevenLabs licence for caching/redistributing generated audio not fetched (only search hint that commercial-use terms vary by plan).
- No Speechace/ELSA Arabic data.

---

## Q7. Licensing for recorded audio

### Takeaway
Common Voice Arabic is CC0 and safe, but is read speech by strangers with no per-word coverage. Forvo is not safe to bundle or cache. Wikimedia Commons not checked. Recorded native speakers under your own written release are the cleanest option.

### Cited Findings
- Common Voice Scripted Speech 23.0 Arabic: 135,805 clips, 158 hours (92 validated), 1,654 speakers, CC0. Users must agree not to try to identify speakers. [vendor doc] — [Mozilla Data Collective](https://datacollective.mozillafoundation.org/datasets/cmflnuzw47jng4x81tavetpul)
- Forvo: per secondary sources it dropped its Creative Commons terms around 2019 for a restrictive licence; API plans reportedly bar commercial use on the non-profit tier and forbid caching audio (links valid about two hours). Sources are secondary and disagree on price ($2/year vs $2/month). [practitioner/anecdote] — [Wikipedia: Forvo](https://en.wikipedia.org/wiki/Forvo); [Techyorker](https://techyorker.com/products/forvo/)
- ElevenLabs terms of service exist at [ElevenLabs ToS (EEA)](https://elevenlabs.io/terms-of-use-eu), but I did not read them. Commercial-use rights vary by plan per [WaveSpeed overview](https://wavespeed.ai/blog/audio-and-voice-models/text-to-speech-api-commercial-use-rights/) [practitioner/anecdote].

### Inferences
- Do not bundle Forvo audio. Use Common Voice only for extracting examples where the sentence happens to match, which is rare.
- Pre-generated TTS files stored as static assets are the cheapest route, but each vendor's licence on redistribution of generated audio must be read before shipping.

### Gaps
- Wikimedia Commons Arabic audio licensing and coverage not checked.
- Azure, Polly, Google terms for storing and redistributing synthesised audio not fetched.

---

## Q8. Shadowing, record-and-compare, ASR-based feedback evidence

### Takeaway
ASR-based pronunciation training has a medium pooled effect for English as an L2, mostly for segmentals, adults and longer treatments. Nothing was found for Arabic or for record-and-compare alone.

### Cited Findings
- Ngo, Chen and Lai (ReCALL 2024): 15 studies, 38 effect sizes, overall g = 0.69 (medium). Larger for segmental than suprasegmental features, for explicit corrective feedback than for dictation-style indirect feedback, for medium-to-long treatment, for adults and intermediates, and for peer practice over solo practice. [meta-analysis/RCT] — [ReCALL meta-analysis](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)
- Amrate and Tsai (ReCALL 2025) systematic review of 30 ASR-CAPT articles (1999 to 2022): mostly adult English learners and segmental production. [expert consensus] — [ReCALL systematic review](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/71E786F7DFC99727837909FDED7A2320/S0958344024000181a.pdf/computer-assisted-pronunciation-training-a-systematic-review.pdf)

### Inferences
- The effect depends on explicit corrective feedback, so a bare score or "recognised / not recognised" would sit at the weak end. Given the ASR accuracy for dialect Arabic, risk of false negatives is high.
- Short exposure does not differ from no ASR, so a one-off "say it" button will not help much.

### Gaps
- No evidence on shadowing, no Arabic CAPT studies, no evidence on self-record-and-compare without scoring.

---

## Implications for Harf Harf

Mapped to CURRICULUM.md principles (§2) and PLAN "Later" items.

### Priority 1: listening-first HVPT drills (supports §2.4 learn, check, practise; §2.5 readable from day one)
1. Build a "listen-pick minimal pair" activity with at least 3 voices per item, mixed MSA and Gulf, immediate feedback on every trial. `listen-pick` already falls back to transliteration, so it stays completable without audio.
2. Slot drills after each letter-family lesson that introduces a hard sound (ص ض ط ظ, ع غ, ف ق, ح خ), and one cumulative contrast set. Keep each drill short (the HVPT meta-analysis moderator "training time" matters, so plan several short sessions over weeks rather than one).

### Priority 2: audio source strategy
- Phase A (cheap, now): pre-generate static MP3/OGG with Azure ar-AE Fatima and Hamdan for Gulf items and Azure ar-SA or ar-EG voices for MSA items. Add Polly Hala as a third Gulf voice. Store as static assets, hash by word id, one folder per voice. This gives the 3 to 4 talker variability and avoids relying on browser voices. Verify vendor redistribution terms first.
- Phase B (quality): have 2 to 4 native speakers (at least one Emirati) record the core set (about 37 letters, about 150 words, about 80 phrases) under a written licence release (CC-BY or all-rights assigned). Use TTS only for items not recorded. Native review of every TTS clip for ق/ج/emphatic realisation is essential.
- Keep the Web Speech API only as a fallback, labelled as such, since voices are missing or inconsistent on several platforms and there is no per-platform matrix. Keep the current hide-when-missing behaviour.
- Do not use Forvo (licence and caching restrictions). Common Voice (CC0) can supply extra talker variety only where a sentence matches.
- Rough cost: TTS is per-character and small for this corpus; recorded audio cost is studio or freelance time. I did not verify current prices.

### Priority 3: a speaking track (PLAN "Later")
- Start with perception-linked production: listen, repeat, record, play back next to the model. No scoring in v1. Add Azure ar-SA pronunciation assessment as an experiment only for MSA items, and do not market it as Gulf feedback, because ar-AE is not supported and the Arabic phoneme labels are not provided.
- Do not ship auto-scored production for Gulf dialect until a pilot with real Turkish learners shows false-negative rates are acceptable (Whisper dialect WERs of roughly 30 to 50% in the benchmarks above).

### Priority 4: Gulf mini-course
- Tag each audio clip MSA or Gulf in data, and explicitly teach ق as [g] and ج as [j]/[ʒ] in Gulf words, using the Polly phoneme table as the starting inventory. Check with a native speaker.

### Minimal-pair drills to build (all from the hard-sound list; word-level items need native verification)
- س / ص (sˤ vs s), ت / ط, د / ض, ذ / ظ, in initial, medial, final position and with all three short vowels.
- ه / ح, ا(ء) / ع (glottal stop vs pharyngeal), خ / ح, غ / ع.
- ك / ق (and the Gulf [g] value for ق).
- ث / س / ت and ذ / ز / د (interdental vs stop or sibilant substitutions).
- Short vs long vowel (َ / ا, ِ / ي, ُ / و) within the same consonant frame.
- Single vs doubled consonant (shadda).
- Heard-form identification: hear a word, pick the correct spelling among emphatic and plain versions.

### Where the current design conflicts with or is unsupported by the evidence
- Audio is optional and hidden when no voice exists, and activities must work without audio. This protects completion, but it means listening training (the best-evidenced element) is absent for many users. Recommended: ship bundled audio so hearing is not at the mercy of OS voices.
- Single-voice, single-engine playback (Web Speech) provides no talker variability, which HVPT treats as a defining feature.
- No explicit perception training for the emphatic and pharyngeal sounds in the current section list (CURRICULUM.md §4 teaches them as letters only). Letter introduction alone is unlikely to give discrimination (inference from the perception studies).
- Transliteration-based speaking track (PLAN "Later") will tend to misrepresent pharyngeals, emphatics and ق/ج Gulf values, since Turkish letters have no way to encode them. Flag this in the speaking track design. (Inference.)
- CURRICULUM.md §2.6 "link every new sound to a Turkish word" is good for easy sounds, but for ع ح ق خ غ ص ض ط ظ there is no Turkish anchor, and a false anchor (ح as Turkish h, ق as k) would reinforce the typical substitutions. Use "closest but not the same" wording. (Inference from the substitution findings.)

---

## Not verified in this session (background knowledge, do not cite as fact)
- Gemination and vowel length difficulty for Turkish speakers.
- Google Cloud, Chirp, Gemini Arabic TTS, ElevenLabs Emirati official support, Polly "Zayd".
- Wikimedia Commons Arabic audio, Speechace and ELSA Arabic.
- Arabic script and audio pairing studies, listening comprehension studies, shadowing evidence.
