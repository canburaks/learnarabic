# SEO notes: "Arapça okuma" (Turkish homepage)

Date: 2026-12-11. Method limits: the WebSearch tool returns summarised result lists, not a real Google SERP. DuckDuckGo showed a bot challenge and Bing returned no results when fetched. So I could NOT see real title tags, H1s, "People also ask" boxes or related searches. Everything below about SERP composition is inferred from which URLs the search tool surfaced for 6 queries. A human should check the live SERP (incognito, google.com.tr) and Search Console before finalising.

## 1. Intent (evidence: weak-to-moderate, inferred)

- Queries run: "Arapça okuma", "Arapça okuma nasıl öğrenilir", "Arapça okumayı öğrenmek", "Arapça okuma öğrenme harfler harekeler başlangıç", "Arapça okuma kaç günde öğrenilir", "harekesiz Arapça okuma".
- Results were dominated by informational/academic material, not courses: DergiPark papers on reading comprehension (https://dergipark.org.tr/tr/download/article-file/162821, https://dergipark.org.tr/en/download/article-file/1095481), Ankara Univ. open course "ARP 121 Okuma I" whose stated goal is recognising the Arabic alphabet and starting reading/writing (https://acikders.ankara.edu.tr/mod/resource/view.php?id=32556), an OMÜ handout on harekeler (https://avys.omu.edu.tr/storage/app/public/rkaragoz/144785/Harekeler.pdf), a MEB curriculum PDF (https://mufredat.meb.gov.tr/Dosyalar/202591213515585-arapca58.pdf).
- Commercial/blog: islamveihsan.com "Arapça Öğrenme Teknikleri" (https://www.islamveihsan.com/arapca-ogrenme-teknikleri.html), boenstitu.com blog on numbers/days with Turkish readings (https://boenstitu.com/blog/arapca-sayilar-ve-okunuslari), Udemy "Learn to Read Arabic for Beginners | Arabic Alphabet" (https://www.udemy.com/course/myprof_arabic01/), Preply tutor pages (https://preply.com/tr/öğretmen/4367144), HelloTalk (https://www.hellotalk.com/tr/learn/arabic).
- Reading of intent: mixed. Main bucket is "how do I read Arabic script (letters + harakat)", with secondary Quran-flavoured material (the Quran/tecvid appears as a side branch in results: tecvid teachers mentioned in the islamveihsan page; harekeler described as invented to prevent Quran misreading, per the OMÜ handout). A secondary academic bucket is "okuma-anlama" (reading comprehension teaching), which is irrelevant to us. I saw no dominant elifba/Kur'an-only page, but a real SERP for Turkish "Arapça okuma" very plausibly leans Kur'an/elifba (Diyanet-style "Kur'an okumayı öğrenme", Elif-Ba); this is UNVERIFIED.
- Implication: there is room for a "script reading for non-Quran learners" page. Copy must disambiguate gently (mention Kur'an in the FAQ, not in the title).

## 2. Title tags / H1s of top pages

Not obtainable (see limits). Page types seen: academic PDFs (DergiPark, Ankara, OMÜ), university/ministry course docs, blog guides (islamveihsan, boenstitu, iienstitu), Udemy course, tutor marketplaces (Preply, italki), language-exchange app (HelloTalk), TTS tools (speechify, speechgen). No dedicated interactive "learn to read" site surfaced. Titles recorded by the tool only: "Arapça Öğrenme Teknikleri" (islamveihsan), "Hızlı Arapça Öğrenme: İlerleme Kaydetmenin 9 Pratik Yolu" (lynote.ai), "Anadili Konuşanlarla Çevrimiçi Arapça Öğren" (HelloTalk). Evidence: moderate for page types, none for H1s.

## 3. PAA / related searches

None observed directly. The user's suggested ones (kaç günde öğrenilir, harekesiz Arapça okuma, Arapça okuma için alfabe) are UNVERIFIED as real PAA. What the sources do answer (so searchers plausibly ask these):
- Arapça alfabede kaç harf var (28 vs 29 depending on hemze; sources disagree) - https://yandex.com.tr/yaozet/t/arap-alfabesi
- Harekeler nedir, kaç tane (3 temel; 8 işaret counting cezm/tenvin/şedde) - OMÜ handout above.
- Neden Arapça okumak zor (mostly consonants, short vowels unwritten) - OMÜ handout.
- Ne kadar sürer: alfabe "birkaç hafta" (English source, https://kalimah-center.com/how-long-does-it-take-to-learn-arabic/); FSI ~hours figures from same commercial source. No Turkish source gives "kaç gün" for reading.
- Harfler başta/ortada/sonda nasıl yazılır (Işık Akademi prep book TOC, https://archive.org/download/13MustuYayinlari/9_Isik-Akademi-Yayinlari.zip/9_Isik-Akademi-Yayinlari%2FArapca Konusma Dersleri-0 - Hazirlik Kitabi - IsikAkademiY.pdf).
- Sayılar/günler ve Türkçe okunuşları (boenstitu links above) - supports our numbers section.

## 4. Variants to use naturally (evidence: weak; common-sense plus snippets)

Arapça okuma, Arapça okuma öğrenme, Arapça okumayı öğrenmek / öğren, Arapça okuma nasıl öğrenilir, Arapça harfler, Arapça alfabe, Arap alfabesi, Arapça harekeler (üstün esre ötre), harekesiz Arapça okuma, Arapça harflerin başta/ortada/sonda şekilleri, Arapça okunuşu / Türkçe okunuşu, sıfırdan Arapça okuma, Arapça okuma yazma, Arapça tabela/menü okuma, Güneş ve ay harfleri, Arapça rakamlar. Searchers expect: letter chart with forms, harakat explained, sound in Turkish terms, time estimate, free/no sign-up, Kur'an relation.

## 5. Recommendation

Title (target ~60 incl. suffix not counted; site appends " · Harf Harf"):
`Arapça Okuma Öğren: Harfler ve Harekeler, Ücretsiz` (50 chars)
Alt: `Arapça Okuma Öğrenme: Harfler, Harekeler, Alıştırma` (51)

Meta description (~154):
`Arapça okumayı sıfırdan öğren: harflerin dört şekli, üstün-esre-ötre, kelime içinde tanıma ve yazma. Ücretsiz, üyeliksiz, Türkçe anlatımlı alıştırmalar.`

H1: `Arapça okumayı sıfırdan öğren` does NOT contain exact "Arapça okuma" as a phrase boundary-wise but does as a prefix ("Arapça okuma" + "yı"). For the exact phrase use: `Arapça okuma öğren: harften kelimeye, adım adım`

FAQ (ids fixed):
- start: "Arapça okumaya nereden başlanır?" - Letters and their four forms first, then üstün/esre/ötre, then short words; use the lesson order.
- duration: "Arapça okuma kaç günde öğrenilir?" - Honest: no fixed figure; alfabe is often described as weeks (https://kalimah-center.com/how-long-does-it-take-to-learn-arabic/); fluent reading takes longer. Do not promise "X günde".
- harakat: "Harekesiz Arapça okunur mu?" - Short vowels are unwritten in most real texts, so reading uses word knowledge and context (https://avys.omu.edu.tr/storage/app/public/rkaragoz/144785/Harekeler.pdf); we teach harakat first, then practice with fewer marks.
- quran: "Bu Arapça okuma dersi Kur'an okumaya yardımcı olur mu?" - Same alphabet and harakat, so yes as a base; but no tecvid or recitation; for that work with a teacher (https://www.islamveihsan.com/arapca-ogrenme-teknikleri.html mentions teachers for tecvid).
- turkish: "Türkçedeki Arapça kökenli kelimeler okumaya yardım eder mi?" - Yes for recognition of loans (kitap, kalem, hayat...) with caveat that sounds/meanings can differ.
- free: "Arapça okuma dersleri ücretsiz mi, üyelik gerekir mi?" - Free, no sign-up, progress saved in the browser only.

Caveat: validate everything against live SERP; the Kur'an-lean claim is the key unknown.
