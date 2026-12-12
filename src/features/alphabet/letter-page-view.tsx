import { type ReactNode, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { getAllLetters, getAvailablePositions, getConfusableLetters } from "@/lib/content/letters";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LetterForm } from "@/components/arabic/letter-form";
import { LetterGlyphPanel } from "@/features/lesson-blocks/parts/letter-glyph-panel";
import { LetterInfo } from "@/features/lesson-blocks/parts/letter-info";
import { LetterFormCards } from "@/features/lesson-blocks/parts/letter-form-cards";
import { LetterCompareView } from "@/features/lesson-blocks/parts/letter-compare-view";
import { GlyphTraceView } from "@/features/lesson-blocks/parts/glyph-trace-view";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";
import { hasStrokes } from "@/features/strokes";
import { LetterPager } from "@/features/alphabet/letter-pager";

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

/**
 * One letter, in learning order (LEARNING-STRATEGY.md: see → recognise → produce):
 * meet it, its forms and why they change, the letters it is confused with, then writing it.
 */
export function LetterPageView({ letter }: { letter: Letter }) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const [position, setPosition] = useState<LetterPosition>(LetterPosition.Isolated);
  const all = getAllLetters();
  const index = all.findIndex((l) => l.id === letter.id);
  const positions = getAvailablePositions(letter);
  const lookalikes = getConfusableLetters(letter);
  const hasDottedLetter = [letter, ...lookalikes].some((l) => l.dots.count > 0);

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
            <LetterGlyphPanel letter={letter} position={position} isNoteHidden className="w-full" />
            {positions.length > 1 && (
              <ToggleGroup
                type="single"
                dir="rtl"
                variant="outline"
                value={position}
                onValueChange={(v) => v && setPosition(v as LetterPosition)}
                aria-label={t("letter.formsSwitcher")}
              >
                {positions.map((p) => (
                  <ToggleGroupItem
                    key={p}
                    value={p}
                    className="h-auto min-h-12 min-w-14 flex-col gap-0 px-2 py-1"
                    aria-label={t("letter.formsSwitcherItem", { position: t(`common:positions.${p}`) })}
                  >
                    <LetterForm letter={letter} position={p} size="lg" />
                    <PositionBadge position={p} className="gap-1" />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
          </div>
          <LetterInfo letter={letter} headingAs="h1" />
        </div>
      </header>

      <Section title={t("letter.formsTitle")} hint={t(`letter.joining.${letter.joining}.body`)}>
        <LetterFormCards letter={letter} selected={position} onSelect={setPosition} isNoteHidden />
        {positions.length > 1 && <p className="text-sm text-muted-foreground">{t("letter.formsHint")}</p>}
      </Section>

      {lookalikes.length > 0 && (
        <Section
          title={t("letter.lookalikesTitle")}
          hint={t(hasDottedLetter ? "letter.lookalikesHint" : "letter.lookalikesHintNoDots")}
        >
          <LetterCompareView letters={[letter, ...lookalikes]} currentId={letter.id} getHref={Routes.letter} />
        </Section>
      )}

      <Section
        title={t("letter.writeTitle")}
        hint={t(hasStrokes(letter, position) ? "letter.writeHint" : "letter.writeHintShape")}
      >
        <GlyphTraceView letter={letter} position={position} onPositionChange={setPosition} isWide />
      </Section>

      <LetterPager prev={all[index - 1]} next={all[index + 1]} />
    </div>
  );
}
