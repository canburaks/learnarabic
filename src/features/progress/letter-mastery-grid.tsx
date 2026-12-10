import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { LearningConfig } from "@/config/learning";
import { ItemKind } from "@/types/content";
import { getAvailablePositions, getCoreLetters } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { useProgressStore } from "@/stores/progress-store";
import { ArabicText } from "@/components/arabic/arabic-text";

/** Heat-map of the 28 letters by average mastery across their forms. */
export function LetterMasteryGrid() {
  const { t } = useTranslation([Namespace.Progress, Namespace.Letters]);
  const mastery = useProgressStore((s) => s.mastery);
  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-7" dir="rtl">
      {getCoreLetters().map((letter) => {
        const boxes = [
          mastery[itemKey(ItemKind.Letter, letter.id)]?.box ?? 0,
          ...getAvailablePositions(letter).map((p) => mastery[itemKey(ItemKind.Letter, letter.id, p)]?.box ?? 0),
        ];
        const level = Math.max(...boxes) / LearningConfig.maxMasteryBox;
        return (
          <Tooltip key={letter.id}>
            <TooltipTrigger asChild>
              <Link
                href={Routes.letter(letter.id)}
                className="relative grid aspect-square place-items-center overflow-hidden rounded-xl border transition-transform hover:scale-105"
              >
                <span className="bg-primary absolute inset-0" style={{ opacity: 0.08 + level * 0.6 }} />
                <ArabicText text={letter.char} size="lg" className="relative" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              {t(`letters:${letter.id}.name`)} · {t("mastery.level", { percent: Math.round(level * 100) })}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
