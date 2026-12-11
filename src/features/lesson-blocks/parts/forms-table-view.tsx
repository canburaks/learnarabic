import { useState } from "react";
import { motion } from "motion/react";
import { MinusIcon, PointerIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { LETTER_POSITIONS, type LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_BORDER_CLASS, FORM_SOFT_BG_CLASS, FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { GlyphStroke } from "@/features/glyph";
import { hasStrokes, StrokePlayer } from "@/features/strokes";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";

interface Active {
  letter: Letter;
  position: LetterPosition;
}

const PREVIEW_SIZE = "9rem";

/** Letters × positional forms; hover / focus / tap a cell for an enlarged preview. */
export function FormsTableView({ letters }: { letters: Letter[] }) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const nameOf = useLetterName();
  const [active, setActive] = useState<Active | null>(null);
  const hasActiveForm = active ? Boolean(active.letter.forms[active.position]) : false;

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      <div className="min-w-0 flex-1 overflow-x-auto rounded-3xl border">
        <table className="w-full min-w-[30rem] border-collapse text-center">
          <caption className="sr-only">{t("table.caption")}</caption>
          <thead>
            <tr className="bg-muted/50">
              <th
                scope="col"
                className="p-3 text-start text-xs font-semibold tracking-wide text-muted-foreground uppercase"
              >
                {t("table.letter")}
              </th>
              {LETTER_POSITIONS.map((p) => (
                <th key={p} scope="col" className="p-3">
                  <PositionBadge position={p} className="justify-center" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {letters.map((letter, row) => (
              <tr key={letter.id} className="border-t">
                <th scope="row" className="p-3 text-start text-sm font-semibold">
                  {nameOf(letter)}
                </th>
                {LETTER_POSITIONS.map((position, col) => {
                  const hasForm = Boolean(letter.forms[position]);
                  const isActive = active?.letter.id === letter.id && active.position === position;
                  const select = () => setActive({ letter, position });
                  return (
                    <motion.td
                      key={position}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ ...Spring.snappy, delay: (row * LETTER_POSITIONS.length + col) * Stagger.tight }}
                      className="p-1.5"
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            onMouseEnter={select}
                            onFocus={select}
                            onClick={select}
                            aria-label={`${nameOf(letter)} · ${t(`common:positions.${position}`)}`}
                            className={cn(
                              "mx-auto flex h-16 w-full min-w-14 items-center justify-center rounded-2xl border-2 border-transparent transition-colors outline-none focus-visible:ring-4 focus-visible:ring-ring/50",
                              hasForm ? "cursor-pointer hover:bg-muted/60" : "border-dashed border-border/70",
                              isActive && hasForm && [FORM_BORDER_CLASS[position], FORM_SOFT_BG_CLASS[position]],
                            )}
                          >
                            {hasForm ? (
                              <LetterForm letter={letter} position={position} size="lg" className="leading-none" />
                            ) : (
                              <MinusIcon className="size-4 text-muted-foreground/60" />
                            )}
                          </button>
                        </TooltipTrigger>
                        {!hasForm && <TooltipContent>{t("common:forms.noInitialMedial")}</TooltipContent>}
                      </Tooltip>
                    </motion.td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside
        aria-live="polite"
        className="flex min-h-48 flex-col items-center justify-center gap-2 overflow-x-clip rounded-3xl border bg-card p-4 lg:w-60"
      >
        {active && hasActiveForm ? (
          <>
            {hasStrokes(active.letter, active.position) ? (
              <StrokePlayer
                key={`${active.letter.id}-${active.position}`}
                letter={active.letter}
                position={active.position}
                size={PREVIEW_SIZE}
              />
            ) : (
              <GlyphStroke letter={active.letter} position={active.position} size={PREVIEW_SIZE} isReplayable={false} />
            )}
            <span className={cn("text-lg font-bold", FORM_TEXT_CLASS[active.position])}>{nameOf(active.letter)}</span>
            <PositionBadge position={active.position} />
          </>
        ) : active ? (
          <p className="text-center text-sm text-balance text-muted-foreground">{t("common:forms.noInitialMedial")}</p>
        ) : (
          <p className="flex items-center gap-2 text-center text-sm text-balance text-muted-foreground">
            <PointerIcon className="size-4 shrink-0" />
            {t("table.previewHint")}
          </p>
        )}
      </aside>
    </div>
  );
}
