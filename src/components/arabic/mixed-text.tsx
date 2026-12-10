import { Fragment } from "react";
import { ARABIC_LANG } from "@/config/i18n";

/** Arabic runs (letters, marks, and spaces between Arabic words). */
const ARABIC_RUN =
  /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]+(?:\s+[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]+)*/g;

/**
 * Renders Turkish/English prose that contains Arabic words: each Arabic run is
 * isolated with <bdi lang="ar" dir="rtl"> and the Arabic font, so bidi ordering
 * and shaping stay correct inside LTR sentences.
 */
export function MixedText({ text }: { text: string }) {
  const parts: Array<{ value: string; isArabic: boolean }> = [];
  let last = 0;
  for (const match of text.matchAll(ARABIC_RUN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push({ value: text.slice(last, start), isArabic: false });
    parts.push({ value: match[0], isArabic: true });
    last = start + match[0].length;
  }
  if (last < text.length) parts.push({ value: text.slice(last), isArabic: false });
  return (
    <>
      {parts.map((p, i) =>
        p.isArabic ? (
          <bdi key={i} lang={ARABIC_LANG} dir="rtl" className="font-arabic text-[1.3em] leading-none">
            {p.value}
          </bdi>
        ) : (
          <Fragment key={i}>{p.value}</Fragment>
        ),
      )}
    </>
  );
}
