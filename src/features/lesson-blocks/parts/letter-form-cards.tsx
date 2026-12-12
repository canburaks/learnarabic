import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { cn } from "@/lib/utils";
import { getAvailablePositions, isNonConnector } from "@/lib/content/letters";
import { getWord } from "@/lib/content/words";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_BORDER_CLASS, FORM_SOFT_BG_CLASS } from "@/components/arabic/form-color";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";
import { WordExample } from "@/features/lesson-blocks/parts/word-example";

interface LetterFormCardsProps {
  letter: Letter;
  selected: LetterPosition;
  onSelect: (position: LetterPosition) => void;
  className?: string;
  /** Hide the "no initial/medial form" note (the page explains joining itself). */
  isNoteHidden?: boolean;
}

/** Available forms as colour-coded cards in RTL order, each with its example word. */
export function LetterFormCards({ letter, selected, onSelect, className, isNoteHidden = false }: LetterFormCardsProps) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const positions = getAvailablePositions(letter);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <ul dir="rtl" className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3">
        {positions.map((position, index) => {
          const word = letter.examples[position] ? getWord(letter.examples[position]) : undefined;
          const isSelected = position === selected;
          return (
            <motion.li
              key={position}
              dir="ltr"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...Spring.gentle, delay: index * Stagger.base }}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border-2 bg-card p-3 transition-colors",
                isSelected ? [FORM_BORDER_CLASS[position], FORM_SOFT_BG_CLASS[position]] : "border-border",
              )}
            >
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={t("common:forms.isPosition", {
                  letter: letter.char,
                  position: t(`common:positions.${position}`),
                })}
                onClick={() => onSelect(position)}
                className="flex flex-col items-center gap-1 rounded-xl outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
              >
                <LetterForm letter={letter} position={position} size="xl" />
                <PositionBadge position={position} />
              </button>
              {word ? (
                <WordExample word={word} letter={letter} position={position} className="border-t pt-2" />
              ) : (
                <p className="border-t pt-2 text-xs text-muted-foreground">{t("spotlight.noExample")}</p>
              )}
            </motion.li>
          );
        })}
      </ul>
      {!isNoteHidden && isNonConnector(letter) && (
        <p className="rounded-xl bg-muted/60 px-3 py-2 text-sm text-muted-foreground">
          {t("common:forms.noInitialMedial")}
        </p>
      )}
    </div>
  );
}
