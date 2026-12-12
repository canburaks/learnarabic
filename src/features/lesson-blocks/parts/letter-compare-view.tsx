import { type ReactNode, useState } from "react";
import Link from "next/link";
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

interface LetterCompareViewProps {
  letters: Letter[];
  /** The letter the page is about: its card is outlined and not a link. */
  currentId?: string;
  /** When given, every other card links to that letter's page. */
  getHref?: (letterId: string) => string;
  className?: string;
}

export function LetterCompareView({ letters, currentId, getHref, className }: LetterCompareViewProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const nameOf = useLetterName();
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const [mode, setMode] = useState<CompareMode>(CompareMode.Side);
  const hasDots = letters.some((letter) => letter.dots.count > 0);
  const modes = Object.values(CompareMode).filter((m) => hasDots || m !== CompareMode.Dots);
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
        {modes.map((m) => (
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
            className="grid grid-cols-1 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] sm:gap-3"
          >
            {letters.map((letter, index) => {
              const aligned = frame?.outlines[index] ?? null;
              const isCurrent = letter.id === currentId;
              const href = isCurrent ? undefined : getHref?.(letter.id);
              return (
                <motion.li
                  key={letter.id}
                  dir="ltr"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...Spring.gentle, delay: index * Stagger.base }}
                  aria-current={isCurrent || undefined}
                  className={cn(
                    "relative flex flex-col items-center gap-2 rounded-2xl border bg-card p-3 transition-colors max-sm:flex-row max-sm:gap-3 max-sm:px-3 max-sm:py-2",
                    isCurrent && "border-primary",
                    href && "focus-within:ring-4 focus-within:ring-ring/50 hover:border-primary/50",
                  )}
                >
                  <CompareGlyph
                    aligned={aligned}
                    viewBox={frame?.viewBox}
                    isDots={mode === CompareMode.Dots}
                    baseClass={baseClass}
                    fallback={<LetterForm letter={letter} position={LetterPosition.Isolated} size="display" />}
                  />
                  <div className="flex flex-col items-center gap-2 max-sm:min-w-24 max-sm:flex-1 max-sm:items-start max-sm:gap-1">
                    {href ? (
                      <Link href={href} className="font-semibold outline-none after:absolute after:inset-0">
                        {nameOf(letter)}
                      </Link>
                    ) : (
                      <span className="font-semibold">{nameOf(letter)}</span>
                    )}
                    <DotChip letter={letter} />
                  </div>
                  <ul
                    dir="rtl"
                    className="flex flex-wrap justify-center gap-x-3 border-t pt-2 max-sm:min-w-0 max-sm:justify-start max-sm:gap-x-2 max-sm:border-t-0 max-sm:pt-0"
                  >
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
  if (!aligned || !viewBox)
    return (
      <div className="flex h-28 items-center max-sm:h-20 max-sm:w-16 max-sm:shrink-0 max-sm:justify-center">
        {fallback}
      </div>
    );
  const parts = isDots ? splitOutline(aligned.d) : null;
  return (
    <svg
      viewBox={viewBox}
      className={cn("h-28 w-full overflow-visible max-sm:h-16 max-sm:w-16 max-sm:shrink-0", baseClass)}
      aria-hidden
    >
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
