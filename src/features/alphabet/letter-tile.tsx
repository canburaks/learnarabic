import Link from "next/link";
import { motion } from "motion/react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { getAvailablePositions } from "@/lib/content/letters";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { LetterForm } from "@/components/arabic/letter-form";
import { useLetterText } from "@/features/lesson-blocks/text/use-content-text";
import { resolveForm } from "@/features/alphabet/alphabet-filters";

interface LetterTileProps {
  letter: Letter;
  view: LetterPosition;
}

/** One letter in the explorer grid; hover/focus slides up all of its forms. */
export function LetterTile({ letter, view }: LetterTileProps) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const { displayName } = useLetterText(letter);
  const { position, isFallback } = resolveForm(letter, view);
  const SunMoon = letter.isSunLetter ? SunIcon : MoonIcon;

  const tile = (
    <Link
      href={Routes.letter(letter.id)}
      aria-label={t("tile.open", { name: displayName })}
      className={cn(
        "group relative flex h-full min-h-44 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl border bg-card p-3 transition-[border-color,box-shadow,opacity] outline-none hover:border-primary/50 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-ring/50",
        isFallback && "border-dashed opacity-60 hover:opacity-100",
      )}
    >
      {letter.isCore && <SunMoon aria-hidden className="absolute start-3 top-3 size-3.5 text-muted-foreground/60" />}
      <LetterForm letter={letter} position={position} size="xl" className="leading-normal" />
      <span className="text-sm font-semibold">{displayName}</span>
      <span className="text-xs text-muted-foreground italic">{letter.translit}</span>
      <span
        dir="rtl"
        className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 border-t bg-card/95 pt-1.5 pb-3 backdrop-blur-sm transition-transform duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0"
      >
        {getAvailablePositions(letter).map((p) => (
          <LetterForm key={p} letter={letter} position={p} size="base" className="leading-none" />
        ))}
      </span>
    </Link>
  );

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={Spring.gentle}
    >
      {isFallback ? (
        <Tooltip>
          <TooltipTrigger asChild>{tile}</TooltipTrigger>
          <TooltipContent>{t("view.fallback", { position: t(`common:positions.${position}`) })}</TooltipContent>
        </Tooltip>
      ) : (
        tile
      )}
    </motion.li>
  );
}
