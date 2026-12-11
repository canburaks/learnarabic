import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcwIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Duration, Ease } from "@/config/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";
import { useGlyphOutline } from "@/features/glyph/use-glyph-outline";
import { GLYPH_STROKE_WIDTH_RATIO, GLYPH_FILL_OPACITY } from "@/features/glyph/glyph-config";
import { parseViewBox } from "@/lib/glyph/outline-geometry";

export interface GlyphStrokeProps {
  letter: Letter;
  position: LetterPosition;
  /** CSS size of the square drawing area, e.g. "12rem". */
  size?: string;
  /** Replays the animation when this value changes. */
  playKey?: number | string;
  className?: string;
  /** Show the replay button (default true). */
  isReplayable?: boolean;
}

const DEFAULT_SIZE = "12rem";

/**
 * A letter form drawn as a vector outline: the contour is traced first, then
 * filled. This animates the SHAPE — it is not the official pen stroke order.
 */
export function GlyphStroke({
  letter,
  position,
  size = DEFAULT_SIZE,
  playKey,
  className,
  isReplayable = true,
}: GlyphStrokeProps) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const { outline, isLoading } = useGlyphOutline(letter, position);
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const shouldReduceMotion = useReducedMotion();
  const [replayCount, setReplayCount] = useState(0);

  const colorClass = shouldColorForms ? FORM_TEXT_CLASS[position] : "text-foreground";
  const label = t("alphabet:glyph.label", { letter: letter.char, position: t(`common:positions.${position}`) });
  const boxStyle = { width: size, height: size };

  if (!outline) {
    return (
      <div
        className={cn("flex items-center justify-center", isLoading && "animate-pulse", className)}
        style={boxStyle}
        role="img"
        aria-label={label}
      >
        <LetterForm letter={letter} position={position} size="display" />
      </div>
    );
  }

  const { width, height } = parseViewBox(outline.viewBox);
  const strokeWidth = Math.max(width, height) * GLYPH_STROKE_WIDTH_RATIO;
  const drawKey = `${letter.id}-${position}-${playKey ?? ""}-${replayCount}`;

  return (
    <div className={cn("group/glyph relative", className)} style={boxStyle}>
      <svg
        viewBox={outline.viewBox}
        role="img"
        aria-label={label}
        className={cn("size-full overflow-visible", colorClass)}
      >
        <motion.path
          key={drawKey}
          d={outline.d}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={shouldReduceMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: GLYPH_FILL_OPACITY }}
          transition={{
            pathLength: { duration: Duration.glyphStroke, ease: Ease.standard },
            fillOpacity: { duration: Duration.glyphFill, delay: Duration.glyphStroke * 0.85, ease: Ease.standard },
          }}
        />
      </svg>
      {isReplayable && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute end-0 top-0 opacity-70 transition-opacity group-hover/glyph:opacity-100 focus-visible:opacity-100"
          aria-label={t("common:actions.replay")}
          onClick={() => setReplayCount((n) => n + 1)}
        >
          <RotateCcwIcon />
        </Button>
      )}
    </div>
  );
}
