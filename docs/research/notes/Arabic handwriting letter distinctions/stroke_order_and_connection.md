# Stroke order, stroke direction and connection technique in Arabic handwriting (pen/pencil)

Evidence labels: [STRONG] = primary/authoritative page read directly; [MEDIUM] = reputable but secondary, or read via search summary; [WEAK] = generic/commercial/low-quality; [NONE] = nothing found.
Method note: about 17 tool calls. Several PDFs (Biadsy 2006, arXiv 1401.0486, LUCIDAH) were returned as binary and could not be read; per-letter stroke diagrams (arrows) live in images that the fetch tool cannot see. Result: I found NO text source that gives verified per-letter stroke sequences. Nothing per-letter below is invented; where I lack a source it is listed under Gaps.

## 1. Per-letter standard stroke sequence and direction (ب, ه, ع, م, ك, ط/ظ, ل vs ا, etc.)

### Takeaway
I could not retrieve any text-accessible, authoritative per-letter stroke-order specification. Only general rules are confirmed: write right to left, arrows mostly clockwise, lift the pen after each stroke, body first and dots after. Per-letter stroke sequences exist only as arrow diagrams in images (Sakkal chart, school kurrasat, Mastering Arabic Script), which I could not read.

### Cited Findings
- Sakkal's Arabic Alphabet Chart (a calligrapher's teaching chart): "Write from right to left"; the arrows "generally" trace a clockwise path; an arrow that starts with a dot marks where each stroke begins; "Remove your pen after each stroke then start the next pen stroke." [STRONG for the general rule; the per-letter arrows are in the image only] — [Sakkal chart](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html)
- Same chart: letters that drop below the baseline and move counterclockwise need a finishing technique ("lift the side of the pen closest to you at end of stroke, then finish with the tip of the pen"). This is a calligraphy (chisel pen) note, and it confirms that some descending letters (the text does not name them) are drawn counterclockwise. [STRONG, but calligraphy-pen specific] — [Sakkal chart](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html)
- Same chart: the text gives no letter-by-letter instructions; those exist only in the chart image, and the linked PDF may contain them. [STRONG] — [Sakkal chart](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html); [PDF](https://www.sakkal.com/articles/sakkal_arabic_alphabet.pdf)
- Tareeq al-Jannah tracing guide: "Arabic letters have a conventional stroke order", "the loops in certain letters are drawn in a specific direction", and wrong order produces "shapes [that] look similar but not identical, especially in letters with loops or connecting strokes that change direction mid-form." It gives no per-letter detail. [WEAK-MEDIUM, commercial learning-site] — [Tareeq al-Jannah](https://www.tareequljannah.com/?p=34796)
- Kalimah Center says worksheets with arrows show "how to properly form each letter" and recommends practising letters in isolation before connected; no stroke sequences given. [WEAK] — [Kalimah](https://kalimah-center.com/improve-your-arabic-writing/)
- Ruq'ah teaching lecture (Mustansiriyah University, Iraq): Ruq'ah is written on a "balance" of two imaginary horizontal lines; the nib is held at 45 degrees; "each letter of Ruq'ah has a direction in which the pen travels on the line, marked by arrows". It names six base letters (alif, ba, nun, ra, ha, ayn) from which, by the cited tradition ("it is said"), all others can be derived, and says compound letters are produced by joining base letters. The arrows are in images not readable here. [MEDIUM, university handout, unattributed claims] — [Mustansiriyah lecture (docx)](https://uomustansiriyah.edu.iq/media/lectures/12/12_2020_03_05!07_25_04_AM.docx)
- A search summary (not the page) says the edurev notes call waw and qaf "single loop strokes", flagged as questionable. Do not use. [WEAK] — [edurev](https://edurev.in/t/478908/Practicing-Letter-Shapes-Initial–Medial–Final-Forms)

### Inferences
- A truthful per-letter animation needs a sourced stroke table; the web text I could reach does not supply one. Obtain it from a printed school kurrasa (UAE/Saudi/Egypt first-grade "كراسة الخط"), Mastering Arabic Script (Wightwick and Gaafar), or by having a native teacher record strokes with a stylus.
- The general rules (right to left, mostly clockwise arrows, lift after each stroke) are safe to state in UI copy.

### Gaps
- No verified stroke sequence for any of: ب, ه, ع, م, ك, ط/ظ, ل, ا, و, ف/ق, ر, س, ص. "ع head counterclockwise?" and "م loop direction" remain UNCONFIRMED. Sakkal says descending counterclockwise letters exist, but the text does not say which.
- Could not read Mastering Arabic Script (slideshare page failed to load; O'Reilly page returned 403).
- No UAE/Saudi/Jordan/Egypt Ministry textbook text retrieved.

## 2. Is there an authoritative standard stroke order, or do sources disagree?

### Takeaway
I found no ministry or standards-body document that fixes stroke order. Teaching sources describe a "conventional" order (body before dots, right to left), but I could not locate explicit statements of disagreement between sources for specific letters. Research literature shows real writers vary, especially in the order of delayed strokes.

### Cited Findings
- The Ruq'ah handout and Sakkal each give a script-specific convention (45 degrees nib / Ruq'ah balance; 70 degree chisel angle / Naskh-style), i.e. the conventions are tied to a script and tool, not a universal standard. [MEDIUM] — [Mustansiriyah lecture](https://uomustansiriyah.edu.iq/media/lectures/12/12_2020_03_05!07_25_04_AM.docx); [Sakkal](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html)
- Handwriting-recognition literature: "the order used to write the delayed strokes change the shape of the whole word greatly"; writers "tend to use some delayed strokes by moving backward to add some diacritics". Izadi and Suen note variation in stroke count and order across writers. [MEDIUM; read via ar5iv for the first, via search summary for Izadi/Suen] — [Large Vocabulary Arabic Online HWR (ar5iv)](https://ar5iv.arxiv.org/html/1410.4688); [Izadi and Suen](https://scitepress.org/PublishedPapers/2008/10870/pdf/index.html)

### Inferences
- Because no standard is found, any stroke order the app adopts is a pedagogical choice and should be labelled "recommended/typical", not "the" correct order.

### Gaps
- Did not find explicit cross-source disagreement (e.g. UAE vs Saudi curricula). UAE Ministry of Education materials not located.

## 3. When dots, hamza, shadda and harakat are added (fluent vs beginner)

### Takeaway
Beginner instruction and fluent writing agree that the letter body comes first and dots come after (dot on ب "after the base stroke, not before"). In fluent writing, dots of a whole connected word are typically deferred until the word body is finished ("delayed strokes"), but this is documented in recognition research, not in a pedagogical source I could read.

### Cited Findings
- "The dot on ب (Ba) is written after the base stroke, not before." [WEAK-MEDIUM] — [Tareeq al-Jannah](https://www.tareequljannah.com/?p=34796)
- Dots and strokes are "usually drawn last in a handwritten word" ("delayed strokes"), arriving out of order relative to the letter body; they are central to online Arabic recognition difficulty. [MEDIUM; search summary of patent US8615131 and Columbia paper, not read in full] — [US8615131B2](https://patents.google.com/patent/US8615131); [Biadsy et al. 2006](https://www.cs.columbia.edu/nlp/papers/2006/biadsy_al_06.pdf)
- "Usually writers tend to use some delayed strokes by moving backward to add some diacritics" — [ar5iv 1410.4688](https://ar5iv.arxiv.org/html/1410.4688)
- Two dots are sometimes written as a short dash in handwriting (patent text, via search summary). [WEAK-MEDIUM] — [US8615131B2](https://patents.google.com/patent/US8615131)
- Ruq'ah is "free of vowel marks except rarely" in everyday use, per the Mustansiriyah handout, and the Wikipedia article says full vowel marks are rarely used in handwriting. [MEDIUM] — [Mustansiriyah lecture](https://uomustansiriyah.edu.iq/media/lectures/12/12_2020_03_05!07_25_04_AM.docx); [Wikipedia Ruqaa](https://en.wikipedia.org/wiki/Ruqaa)

### Inferences
- For beginners, "body first, then dots/marks immediately after that letter" is the simplest rule; a "dots after the whole connected group" mode would match fluent handwriting. Both are defensible; which one schools teach is unsourced here.

### Gaps
- No source found on hamza, shadda or harakat timing in handwriting (harakat are commonly written last; unsourced here).
- No source on whether schools teach per-letter dots versus per-word dots.

## 4. Connections between letter pairs, ligatures (لا, لله), nesting vs flattened, pen lifts

### Takeaway
Confirmed: non-connectors (ا د ذ ر ز و) break the group and force a pen lift; لا is the one mandatory ligature; ج/ح/خ and م/ي can connect from above (traditional) or flatten on the baseline (simplified). Specific pair techniques (ل+م, ي final, لله) are not sourced.

### Cited Findings
- Connectors join to the next letter; breaks always occur directly after a non-connector; handwriting shows "a break between ر and the next letter". [STRONG for rule] — [Wikibooks Arabic Alphabet](https://en.wikibooks.org/wiki/Arabic/The_Alphabet)
- Sakkal: gray-background letters do not connect to the left even mid-word and the following letter takes the initial form; Jeem/Ha/Kha and Meem/Ya "may connect to the previous letter from above instead of from the right on the baseline, as in traditional calligraphy", creating special ligature shapes; "in printing, simplified fonts will have these letters connecting on the base line"; Lam-Alif is a special ligature. [STRONG] — [Sakkal chart](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html)
- Non-connectors: Alif, Dal, Dhal, Ra, Zayn, Waw "never connect to the letter that follows them". [MEDIUM] — [Tareeq al-Jannah](https://www.tareequljannah.com/?p=34796)
- Lam-alif is "the only mandatory ligature" (unligated لا is hard to read); in proportioned scripts it has three varieties, the most popular the scribal form with a triangular base. [MEDIUM; from search summary of Wikipedia/Unicode TN46 style sources] — [Unicode TN46](https://www.unicode.org/notes/tn46/tn46-1.pdf); [Rasm/Wikipedia result](https://www.Wikipedia.org/wiki/Rasm)
- Ruq'ah is stripped of "elongation, decorations or lifting of the pen" (Monotype, via search summary) and the Mustansiriyah handout says ornament appears only at the end of ر and د joined to a preceding letter. [MEDIUM] — [Monotype](https://monotype.com/ja/node/1561); [Mustansiriyah lecture](https://uomustansiriyah.edu.iq/media/lectures/12/12_2020_03_05!07_25_04_AM.docx)
- Some non-joining letters can connect forward in special fusions (forum, typedrawers). [WEAK] — [TypeDrawers](https://typedrawers.com/discussion/comment/71821)

### Inferences
- Pen lifts: after every non-connector, and between body and dot strokes. Whether specific connecting letters (ك with its upper stroke, ط/ظ) need a lift mid-letter is not sourced.

### Gaps
- Nothing on لله (Allah ligature) handwriting, ل+م, ي final after different letters, kashida/tatweel in handwriting, or Ruq'ah nesting vs flattening beyond Sakkal's note.

## 5. Stroke-order data in handwriting datasets: usable for animations or checking learners?

### Takeaway
Online datasets (ADAB, AOLAH, AltecOnDB) record pen trajectories with pen-up/down, so stroke order of real writers exists, but they are word/character-level research data with varied writer behaviour and access/licence limits, not curated pedagogical stroke orders.

### Cited Findings
- ADAB: online Arabic handwriting database of 937 Tunisian town/village names, about 20K samples from more than 170 writers; per-sample InkML trajectory plus image; files behind IEEE DataPort login. [MEDIUM] — [ADAB (IEEE DataPort)](https://ieee-dataport.org/open-access/adab-database); [ar5iv 1410.4688](https://ar5iv.arxiv.org/html/1410.4688)
- AOLAH (Aswan University): 2,520 character samples (28 letters, 90 volunteer writers, unrestricted style) and 1,530 stroke samples covering 17 stroke classes; CSV; CC BY 4.0; page does not define the 17 strokes or give an order. [STRONG on facts read] — [AOLAH](https://ieee-dataport.org/open-access/aolah-databases-online-arabic-characters-and-arabic-characters-strokes)
- AltecOnDB: large-vocabulary Arabic online handwriting database. Not read in detail. [WEAK] — [AltecOnDB](https://ar5iv.arxiv.org/html/1412.7626)
- Recognition systems cope with variable order of delayed strokes by reordering (reported to fix more than 96 percent of cases) rather than requiring a fixed order. [MEDIUM] — [ar5iv 1410.4688](https://ar5iv.arxiv.org/html/1410.4688)
- No IME/handwriting-input source on Arabic stroke order was found. KHATT (online variants) not examined.

### Inferences
- Writer-trajectory data could be mined (e.g. AOLAH letter trajectories, CC BY 4.0) to derive typical start points and directions, but with 90 unrestricted writers one would have to take a majority vote and have a teacher review; not authoritative.
- Learner-stroke checking is feasible on the recognition side because systems already tolerate delayed-stroke reordering; an app check should therefore be lenient on dot order but strict on direction/start point of the main body (design inference).

### Gaps
- Biadsy 2006, arXiv 1401.0486 and LUCIDAH PDFs unreadable; their dataset details unverified. No Arabic equivalent of Hanzi Writer data found.

## 6. Common learner errors and consequences

### Takeaway
Sourced learner errors are limited: writing left to right, disconnecting letters that should join, using isolated forms inside words, confusing look-alike letters; wrong order is said to distort loop shapes. Dots-first and wrong loop direction are plausible but not specifically sourced.

### Cited Findings
- Common mistakes: writing left to right; leaving gaps by not connecting; using isolated form in medial/final position; confusing ب/ت/ث and ص/ض, ة/ه, ى/ا. [WEAK-MEDIUM] — [Kalimah](https://kalimah-center.com/improve-your-arabic-writing/)
- "Your eye wants to scan left. Your hand wants to push right"; wrong stroke order makes shapes "similar but not identical", especially loops and direction changes; practising on plain paper builds proportion habits "hard to correct later". [WEAK-MEDIUM] — [Tareeq al-Jannah](https://www.tareequljannah.com/?p=34796)
- Sakkal: stroke shapes, angles and proportions should stay consistent; align the baseline. [STRONG] — [Sakkal](https://www.sakkal.com/articles/sakkal_arabic_alphabet.html)

### Inferences
- Since ب/ت/ث, ج/ح/خ share bodies and differ only in dots, dot count/position errors change the letter (so dots matter even if their order is flexible).

### Gaps
- No research on consequences of loop-direction errors or dots-first for legibility or fluency.

## Implication for the project (outline)
The app animates font outlines, which is not real stroke order. True stroke-order animation needs, per letter and per positional form: ordered list of strokes, each a polyline/Bezier centreline with a start point and direction, pen-up markers, connection entry/exit points on the baseline, and the position/timing of dots (and a flag for body-then-dots vs deferred). That data was not available from any source I could read; options are a verified school kurrasa, a native-teacher stylus recording, or mining AOLAH (CC BY 4.0) with human review. Label any animation "typical/recommended order".
