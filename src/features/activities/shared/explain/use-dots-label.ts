import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { DotPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";

/** Returns a function that describes a letter's dots in words ("1 nokta altta" / "noktasız"). */
export const useDotsLabel = (): ((letter: Letter) => string) => {
  const { t } = useTranslation(Namespace.Feedback);
  return (letter) =>
    letter.dots.count === 0 || letter.dots.position === DotPosition.None
      ? t("dots.none")
      : t(`dots.${letter.dots.position}`, { count: letter.dots.count });
};
