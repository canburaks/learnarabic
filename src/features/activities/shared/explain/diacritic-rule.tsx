import { useTranslation } from "next-i18next/pages";
import { DiacriticKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import type { Syllable } from "@/features/activities/diacritic-match/generate";

function SyllableCell({ syllable }: { syllable: Syllable }) {
  return (
    <>
      <ArabicText text={syllable.text} size="lg" className="leading-tight" />
      <span className="text-sm font-semibold">{syllable.sound || syllable.letter.translit}</span>
    </>
  );
}

const isLongVsShort = (a: Syllable, b: Syllable) => {
  const kinds = [a.diacritic.kind, b.diacritic.kind];
  return kinds.includes(DiacriticKind.LongVowel) && kinds.includes(DiacriticKind.ShortVowel);
};

/** Sound difference between the picked syllable and the right one; the rule of the right mark. */
export function DiacriticRule({ target, chosen }: { target: Syllable; chosen?: Syllable }) {
  const { t } = useTranslation(Namespace.Feedback);
  const wrong = chosen && chosen.id !== target.id ? chosen : undefined;
  const diffKey = !wrong
    ? undefined
    : wrong.letter.id === target.letter.id
      ? "diacritic.sameLetter"
      : wrong.diacritic.id === target.diacritic.id
        ? "diacritic.sameMark"
        : "diacritic.bothDiffer";
  return (
    <ExplainNote>
      {wrong && (
        <ChosenVsCorrect chosen={<SyllableCell syllable={wrong} />} correct={<SyllableCell syllable={target} />} />
      )}
      {diffKey && <ExplainLine>{t(diffKey)}</ExplainLine>}
      <ExplainLine>{t(`diacritic.rule.${target.diacritic.id}`)}</ExplainLine>
      {wrong && wrong.diacritic.id !== target.diacritic.id && (
        <ExplainLine>{t(`diacritic.rule.${wrong.diacritic.id}`)}</ExplainLine>
      )}
      {wrong && isLongVsShort(target, wrong) && <ExplainLine>{t("diacritic.shortLong")}</ExplainLine>}
    </ExplainNote>
  );
}
