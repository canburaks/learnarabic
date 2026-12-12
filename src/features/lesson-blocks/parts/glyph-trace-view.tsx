import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAvailablePositions } from "@/lib/content/letters";
import { GlyphStroke, TracePad } from "@/features/glyph";
import { hasStrokes, PenHoldGuide, StrokePlayer, StrokePlayerVariant } from "@/features/strokes";
import { LetterForm } from "@/components/arabic/letter-form";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";

interface GlyphTraceViewProps {
  letter: Letter;
  positions?: LetterPosition[];
  /** Controlled position, for pages that share it with other sections. */
  position?: LetterPosition;
  onPositionChange?: (position: LetterPosition) => void;
  /** Two equal columns on large screens (full-width pages, not lesson steps). */
  isWide?: boolean;
}

const DEMO_SIZE = "13rem";
const DEMO_SIZE_WIDE = "24rem";

/** Per-position tabs (right to left, like the form cards): watch the shape being drawn, then trace it yourself. */
export function GlyphTraceView({ letter, positions, position, onPositionChange, isWide = false }: GlyphTraceViewProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const available = getAvailablePositions(letter);
  const tabs = (positions ?? available).filter((p) => available.includes(p));
  const [ownPosition, setOwnPosition] = useState<LetterPosition>(tabs[0]);
  const value = position ?? ownPosition;
  if (tabs.length === 0) return null;

  return (
    <Tabs
      dir="rtl"
      value={value}
      onValueChange={(v) => {
        setOwnPosition(v as LetterPosition);
        onPositionChange?.(v as LetterPosition);
      }}
      className="flex-col gap-4"
    >
      {/* The base list has a fixed height per orientation, so the override needs the same variant. */}
      {tabs.length > 1 && (
        <TabsList
          className="self-end group-data-horizontal/tabs:h-auto max-sm:w-full max-sm:self-stretch"
          aria-label={t("glyphTrace.tabs")}
        >
          {tabs.map((p) => (
            <TabsTrigger
              key={p}
              value={p}
              className="h-auto gap-2 px-3 py-1.5 max-sm:flex-col max-sm:gap-0 max-sm:px-1"
            >
              <LetterForm letter={letter} position={p} size="sm" />
              <PositionBadge position={p} />
            </TabsTrigger>
          ))}
        </TabsList>
      )}
      {tabs.map((p) => (
        <TabsContent
          key={p}
          value={p}
          dir="ltr"
          className={cn(
            "grid gap-4",
            isWide ? "lg:grid-cols-2 lg:items-start lg:gap-6" : "md:grid-cols-[auto_1fr] md:items-start",
          )}
        >
          {hasStrokes(letter, p) ? (
            <div className={cn("w-full min-w-0 overflow-x-clip rounded-3xl border bg-card p-4", !isWide && "md:w-80")}>
              <StrokePlayer
                letter={letter}
                position={p}
                variant={StrokePlayerVariant.Full}
                size={isWide ? DEMO_SIZE_WIDE : DEMO_SIZE}
                className="items-center [&>*:not(:first-child)]:w-full"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-3xl border bg-card p-3">
                <GlyphStroke letter={letter} position={p} size={DEMO_SIZE} />
              </div>
              <p className="max-w-52 text-center text-xs text-balance text-muted-foreground">{t("glyph.note")}</p>
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-4">
            <TracePad letter={letter} position={p} className={cn(!isWide && "max-w-2xl")} />
            <PenHoldGuide className={cn(!isWide && "max-w-2xl")} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
