import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { getAllLetters } from "@/lib/content/letters";
import { ArabicText } from "@/components/arabic/arabic-text";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import { DEFINITE_ARTICLE, SHADDA } from "@/features/activities/shared/constants";
import { SunMoonBin } from "@/features/activities/sun-moon-sort/generate";

interface SunMoonRuleProps {
  letter: Letter;
  answer: SunMoonBin;
  /** Bin the learner chose when wrong. */
  chosen?: SunMoonBin;
}

const sunLetters = () => getAllLetters().filter((l) => l.isCore && l.isSunLetter);

/** The ال rule: the lam assimilates before a sun letter (shown with the shadda). */
export function SunMoonRule({ letter, answer, chosen }: SunMoonRuleProps) {
  const { t } = useTranslation(Namespace.Feedback);
  const { t: ta } = useTranslation(Namespace.Activities);
  const nameOf = useLetterName();
  const isSun = answer === SunMoonBin.Sun;
  const Icon = isSun ? SunIcon : MoonIcon;
  const name = nameOf(letter);
  return (
    <ExplainNote>
      {chosen && chosen !== answer && (
        <ExplainLine>
          {t("sunMoon.youSaid", { letter: name, correct: ta(`sunMoon.${answer}`), chosen: ta(`sunMoon.${chosen}`) })}
        </ExplainLine>
      )}
      <ExplainLine className="flex flex-wrap items-center gap-2">
        <Icon className={isSun ? "size-4 text-gold-ink" : "size-4 text-accent-indigo"} />
        <ArabicText text={DEFINITE_ARTICLE + letter.char} size="base" />
        <span aria-hidden>→</span>
        <ArabicText text={isSun ? letter.char + SHADDA : DEFINITE_ARTICLE + letter.char} size="base" />
      </ExplainLine>
      <ExplainLine>{t(isSun ? "sunMoon.ruleSun" : "sunMoon.ruleMoon", { letter: name })}</ExplainLine>
      {isSun && chosen && chosen !== answer && (
        <ExplainLine className="flex flex-wrap items-center gap-x-2">
          <span>{t("sunMoon.sunLetters")}:</span>
          <ArabicText
            text={sunLetters()
              .map((l) => l.char)
              .join(" ")}
            size="base"
          />
        </ExplainLine>
      )}
    </ExplainNote>
  );
}
