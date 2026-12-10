import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { GlyphStroke } from "@/features/glyph";

interface LetterGlyphPanelProps {
  letter: Letter;
  position: LetterPosition;
  className?: string;
}

const GLYPH_PANEL_SIZE = "15rem";

/** Large animated glyph with the honest "shape, not stroke order" note. */
export function LetterGlyphPanel({ letter, position, className }: LetterGlyphPanelProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  return (
    <figure className={cn("bg-pattern-mashrabiya bg-card flex flex-col items-center gap-2 rounded-3xl border p-4", className)}>
      <GlyphStroke letter={letter} position={position} size={GLYPH_PANEL_SIZE} />
      <figcaption className="text-muted-foreground max-w-60 text-center text-xs text-balance">{t("glyph.note")}</figcaption>
    </figure>
  );
}
