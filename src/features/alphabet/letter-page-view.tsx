import { type ReactNode, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { JoiningType, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { getAllLetters, getAvailablePositions, getFamilyMembers } from "@/lib/content/letters";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LetterForm } from "@/components/arabic/letter-form";
import { FormLegend } from "@/features/home/form-legend";
import { LetterGlyphPanel } from "@/features/lesson-blocks/parts/letter-glyph-panel";
import { LetterInfo } from "@/features/lesson-blocks/parts/letter-info";
import { LetterFormCards } from "@/features/lesson-blocks/parts/letter-form-cards";
import { LetterCompareView } from "@/features/lesson-blocks/parts/letter-compare-view";
import { GlyphTraceView } from "@/features/lesson-blocks/parts/glyph-trace-view";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";
import { LetterPager } from "@/features/alphabet/letter-pager";
import { hasStrokes, PenHoldGuide, StrokePlayer, StrokePlayerVariant } from "@/features/strokes";

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {hint && <p className="max-w-2xl text-base text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

/** Everything about one letter: animated glyph, forms, examples, joining, family, tracing. */
export function LetterPageView({ letter }: { letter: Letter }) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const [position, setPosition] = useState<LetterPosition>(LetterPosition.Isolated);
  const all = getAllLetters();
  const index = all.findIndex((l) => l.id === letter.id);
  const isWriteShown = hasStrokes(letter, position);
  const family = getFamilyMembers(letter.family);

  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-5">
        <Link
          href={Routes.alphabet()}
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          {t("letter.backToGrid")}
        </Link>
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-start">
          <div className="flex flex-col items-center gap-3">
            <LetterGlyphPanel letter={letter} position={position} isNoteHidden />
            <ToggleGroup
              type="single"
              variant="outline"
              value={position}
              onValueChange={(v) => v && setPosition(v as LetterPosition)}
              aria-label={t("letter.formsSwitcher")}
            >
              {getAvailablePositions(letter).map((p) => (
                <ToggleGroupItem
                  key={p}
                  value={p}
                  className="h-auto min-h-12 min-w-12 px-3 py-0.5"
                  aria-label={t("letter.formsSwitcherItem", { position: t(`common:positions.${p}`) })}
                >
                  <LetterForm letter={letter} position={p} size="lg" />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <LetterInfo letter={letter} headingAs="h1" />
        </div>
      </header>

      <Section title={t("letter.formsTitle")} hint={t("letter.formsHint")}>
        <FormLegend />
        <LetterFormCards letter={letter} selected={position} onSelect={setPosition} />
      </Section>

      {isWriteShown && (
        <Section title={t("letter.writeTitle")} hint={t("letter.writeHint")}>
          <div className="flex flex-col gap-4">
            <div className="min-w-0 overflow-x-clip rounded-3xl border bg-card p-5">
              <StrokePlayer
                key={`${letter.id}-${position}`}
                letter={letter}
                position={position}
                variant={StrokePlayerVariant.Full}
                size="30rem"
                className="items-center [&>*:not(:first-child)]:w-full"
              />
            </div>
            <PenHoldGuide />
          </div>
        </Section>
      )}

      <Section title={t("letter.joiningTitle")}>
        <div className="flex flex-col gap-3 rounded-3xl border bg-card p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={letter.joining === JoiningType.Dual ? "default" : "secondary"}>
              {t(`letter.joining.${letter.joining}.label`)}
            </Badge>
            {getAvailablePositions(letter).map((p) => (
              <PositionBadge key={p} position={p} />
            ))}
          </div>
          <p className="text-base leading-relaxed">{t(`letter.joining.${letter.joining}.body`)}</p>
        </div>
      </Section>

      <Section title={t("letter.familyTitle")} hint={family.length > 1 ? t("letter.familyHint") : undefined}>
        {family.length > 1 ? (
          <LetterCompareView letters={family} />
        ) : (
          <p className="text-muted-foreground">{t("letter.familyAlone")}</p>
        )}
      </Section>

      <Section title={t("letter.traceTitle")} hint={t("letter.traceHint")}>
        <GlyphTraceView letter={letter} isPenGuideHidden={isWriteShown} />
      </Section>

      <LetterPager prev={all[index - 1]} next={all[index + 1]} />
    </div>
  );
}
