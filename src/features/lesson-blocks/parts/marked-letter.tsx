import { ARABIC_LANG } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { ArabicSize } from "@/components/arabic/arabic-text";

interface MarkedLetterProps {
  /** Base character (a letter or tatweel). */
  base: string;
  /** Diacritic (or vowel letter) drawn on the base, highlighted. */
  mark: string;
  size?: keyof typeof ArabicSize;
  className?: string;
}

/** True when every character is a combining mark (harakat, tanwin, shadda…), not a vowel letter. */
const isCombining = (text: string) => /^\p{Mn}+$/u.test(text);

/**
 * A letter with its mark in a highlight colour.
 *
 * A combining mark is shaped into one glyph cluster with its letter, and browsers paint the
 * cluster in one colour, so a `<span>` around the mark alone is ignored. Instead the whole
 * cluster is drawn in gold underneath and the bare letter is laid exactly over it in the
 * normal ink: only the mark shows gold. Marks never change the letter's shape, so the two
 * layers line up. Vowel letters (ا ي و) are glyphs of their own and are coloured directly.
 * `leading-[2]`: marks sit above and below the letter, outside the tighter display line height.
 */
export function MarkedLetter({ base, mark, size = "display", className }: MarkedLetterProps) {
  return (
    <span
      lang={ARABIC_LANG}
      dir="rtl"
      // The leading must follow the size class: tailwind-merge drops a line height placed before a font size.
      className={cn("relative inline-block font-arabic", ArabicSize[size], "leading-[2]", className)}
    >
      {isCombining(mark) ? (
        <>
          <span className="text-gold-ink">
            {base}
            {mark}
          </span>
          <span aria-hidden="true" className="absolute inset-0">
            {base}
          </span>
        </>
      ) : (
        <>
          <span>{base}</span>
          <span className="text-gold-ink">{mark}</span>
        </>
      )}
    </span>
  );
}
