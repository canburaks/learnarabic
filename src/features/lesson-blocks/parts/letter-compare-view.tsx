import { type ReactNode, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { DotPosition, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Duration, Spring, Stagger } from "@/config/motion";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Badge } from "@/components/ui/badge";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { getAvailablePositions } from "@/lib/content/letters";
import { splitOutline } from "@/lib/glyph/outline-geometry";
import { useSettingsStore } from "@/stores/settings-store";
import { useGlyphOutlines } from "@/features/glyph";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { type AlignedOutline, alignOutlines } from "@/features/lesson-blocks/parts/glyph-frame";

const CompareMode = {
  Side: "side",
  Dots: "dots",
  Overlay: "overlay",
} as const;
type CompareMode = (typeof CompareMode)[keyof typeof CompareMode];

/** Distinct hues for overlaid outlines (section accents, not the form colours). */
const OVERLAY_CLASSES = [
  "text-accent-teal",
  "text-accent-coral",
  "text-accent-indigo",
  "text-accent-gold",
  "text-accent-plum",
  "text-accent-olive",
] as const;

const OVERLAY_FILL_OPACITY = 0.28;
const OUTLINE_STROKE = 7;

export function LetterCompareView({ letters, className }: { letters: Letter[]; className?: string }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const nameOf = useLetterName();
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const [mode, setMode] = useState<CompareMode>(CompareMode.Side);
  const results = useGlyphOutlines(letters, LetterPosition.Isolated);
  const frame = alignOutlines(results.map((r) => r.outline));
  const baseClass = shouldColorForms ? FORM_TEXT_CLASS[LetterPosition.Isolated] : "text-foreground";

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <ToggleGroup
        type="single"
        variant="outline"
        value={mode}
        onValueChange={(value) => value && setMode(value as CompareMode)}
        aria-label={t("compare.modeLabel")}
        className="flex-wrap"
      >
        {Object.values(CompareMode).map((m) => (
          <ToggleGroupItem key={m} value={m}>
            {t(`compare.mode.${m}`)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <AnimatePresence mode="wait">
        {mode === CompareMode.Overlay ? (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: Duration.base }}
            className="flex flex-col items-center gap-3 rounded-3xl border bg-card p-4"
          >
            {frame ? (
              <svg
                viewBox={frame.viewBox}
                className="h-56 w-full max-w-md overflow-visible"
                role="img"
                aria-label={t("compare.overlayLabel")}
              >
                {frame.outlines.map((o, i) =>
                  o ? (
                    <path
                      key={letters[i].id}
                      d={o.d}
                      transform={`translate(${o.dx} 0)`}
                      fill="currentColor"
                      fillOpacity={OVERLAY_FILL_OPACITY}
                      stroke="currentColor"
                      strokeWidth={OUTLINE_STROKE}
                      className={OVERLAY_CLASSES[i % OVERLAY_CLASSES.length]}
                    />
                  ) : null,
                )}
              </svg>
            ) : null}
            <ul className="flex flex-wrap justify-center gap-3 text-sm">
              {letters.map((letter, i) => (
                <li key={letter.id} className="flex items-center gap-1.5">
                  <span className={cn("size-3 rounded-full bg-current", OVERLAY_CLASSES[i % OVERLAY_CLASSES.length])} />
                  <LetterForm letter={letter} position={LetterPosition.Isolated} size="sm" isColored={false} />
                  <span>{nameOf(letter)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : (
          <motion.ul
            key="columns"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: Duration.base }}
            dir="rtl"
            className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3"
          >
            {letters.map((letter, index) => {
              const aligned = frame?.outlines[index] ?? null;
              return (
                <motion.li
                  key={letter.id}
                  dir="ltr"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...Spring.gentle, delay: index * Stagger.base }}
                  className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-3"
                >
                  <CompareGlyph
                    aligned={aligned}
                    viewBox={frame?.viewBox}
                    isDots={mode === CompareMode.Dots}
                    baseClass={baseClass}
                    fallback={<LetterForm letter={letter} position={LetterPosition.Isolated} size="display" />}
                  />
                  <span className="font-semibold">{nameOf(letter)}</span>
                  <DotChip letter={letter} />
                  <ul dir="rtl" className="flex flex-wrap justify-center gap-x-3 border-t pt-2">
                    {getAvailablePositions(letter).map((p) => (
                      <li key={p}>
                        <LetterForm letter={letter} position={p} size="lg" />
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

interface CompareGlyphProps {
  aligned: AlignedOutline | null;
  viewBox?: string;
  isDots: boolean;
  baseClass: string;
  fallback: ReactNode;
}

function CompareGlyph({ aligned, viewBox, isDots, baseClass, fallback }: CompareGlyphProps) {
  if (!aligned || !viewBox) return <div className="flex h-28 items-center">{fallback}</div>;
  const parts = isDots ? splitOutline(aligned.d) : null;
  return (
    <svg viewBox={viewBox} className={cn("h-28 w-full overflow-visible", baseClass)} aria-hidden>
      <g transform={`translate(${aligned.dx} 0)`}>
        {parts ? (
          <>
            <path d={parts.body} fill="currentColor" className="transition-opacity" opacity={0.4} />
            {parts.marks.map((m) => (
              <path key={m.d} d={m.d} className="fill-gold-ink stroke-gold-ink" strokeWidth={OUTLINE_STROKE} />
            ))}
          </>
        ) : (
          <path d={aligned.d} fill="currentColor" />
        )}
      </g>
    </svg>
  );
}

/** Dot count/position from letter data (exact), not guessed from the glyph outline. */
function DotChip({ letter }: { letter: Letter }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const { count, position } = letter.dots;
  if (count === 0 || position === DotPosition.None) return <Badge variant="outline">{t("compare.noDots")}</Badge>;
  return <Badge variant="secondary">{t(`compare.dots.${position}`, { count })}</Badge>;
}
