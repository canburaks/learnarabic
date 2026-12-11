import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { GlyphStroke } from "@/features/glyph";
import { hasStrokes, StrokePlayer } from "@/features/strokes";

interface LetterGlyphPanelProps {
  letter: Letter;
  position: LetterPosition;
  className?: string;
  /** Hide the caption (the page shows the stroke-order note elsewhere). */
  isNoteHidden?: boolean;
}

const GLYPH_PANEL_SIZE = "15rem";

/** Large animated glyph: the pen-stroke animation when stroke data exists, else the shape outline. */
export function LetterGlyphPanel({ letter, position, className, isNoteHidden = false }: LetterGlyphPanelProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const isStroked = hasStrokes(letter, position);
  return (
    <figure
      className={cn(
        "bg-pattern-mashrabiya flex flex-col items-center gap-2 overflow-x-clip rounded-3xl border bg-card p-4",
        className,
      )}
    >
      {isStroked ? (
        <StrokePlayer key={`${letter.id}-${position}`} letter={letter} position={position} size={GLYPH_PANEL_SIZE} />
      ) : (
        <GlyphStroke letter={letter} position={position} size={GLYPH_PANEL_SIZE} />
      )}
      {!(isNoteHidden && isStroked) && (
        <figcaption className="max-w-60 text-center text-xs text-balance text-muted-foreground">
          {t(isStroked ? "strokes.honesty" : "glyph.note")}
        </figcaption>
      )}
    </figure>
  );
}
