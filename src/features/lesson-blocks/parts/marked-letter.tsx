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

/** A letter with its mark in a highlight colour (one text run, so the mark stays attached). */
export function MarkedLetter({ base, mark, size = "display", className }: MarkedLetterProps) {
  return (
    <span lang={ARABIC_LANG} dir="rtl" className={cn("inline-block font-arabic", ArabicSize[size], className)}>
      <span>{base}</span>
      <span className="text-gold-ink">{mark}</span>
    </span>
  );
}
