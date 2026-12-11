import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAvailablePositions } from "@/lib/content/letters";
import { GlyphStroke, TracePad } from "@/features/glyph";
import { hasStrokes, PenHoldGuide, StrokePlayer, StrokePlayerVariant } from "@/features/strokes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LetterForm } from "@/components/arabic/letter-form";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";

interface GlyphTraceViewProps {
  letter: Letter;
  positions?: LetterPosition[];
}

const DEMO_SIZE = "13rem";

/** Per-position tabs: watch the shape being drawn, then trace it yourself. */
export function GlyphTraceView({ letter, positions }: GlyphTraceViewProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const available = getAvailablePositions(letter);
  const tabs = (positions ?? available).filter((p) => available.includes(p));
  const [value, setValue] = useState<LetterPosition>(tabs[0]);
  if (tabs.length === 0) return null;

  return (
    <Tabs value={value} onValueChange={(v) => setValue(v as LetterPosition)} className="flex-col gap-4">
      <TabsList className="h-auto flex-wrap" aria-label={t("glyphTrace.tabs")}>
        {tabs.map((p) => (
          <TabsTrigger key={p} value={p} className="gap-2 px-3 py-1.5">
            <LetterForm letter={letter} position={p} size="sm" className="leading-none" />
            <PositionBadge position={p} />
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((p) => (
        <TabsContent key={p} value={p} className="grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
          {hasStrokes(letter, p) ? (
            <div className="w-full overflow-x-clip rounded-3xl border bg-card p-4 md:w-80">
              <StrokePlayer
                letter={letter}
                position={p}
                variant={StrokePlayerVariant.Full}
                size={DEMO_SIZE}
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
          <div className="flex flex-col gap-4">
            <TracePad letter={letter} position={p} className="max-w-2xl" />
            <Accordion type="single" collapsible className="max-w-2xl">
              <AccordionItem value="pen-hold">
                <AccordionTrigger>{t("penHold.title")}</AccordionTrigger>
                <AccordionContent>
                  <PenHoldGuide />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
