import { useTranslation } from "next-i18next/pages";
import type { Phrase } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import { RegisterBadge } from "@/features/activities/shared/register-badge";

function PhraseCell({ phrase }: { phrase: Phrase }) {
  const { t } = useTranslation(Namespace.Phrases);
  return (
    <>
      <ArabicText text={phrase.voweled} size="base" respectHarakatSetting />
      <span className="text-sm font-semibold">{t(`${phrase.id}.meaning`)}</span>
      <RegisterBadge register={phrase.register} />
    </>
  );
}

/** Meaning + register (MSA vs Gulf) of the right phrase; the picked one beside it when wrong. */
export function PhraseRule({ answer, chosen }: { answer: Phrase; chosen?: Phrase }) {
  const { t } = useTranslation(Namespace.Feedback);
  const wrong = chosen && chosen.id !== answer.id ? chosen : undefined;
  return (
    <ExplainNote>
      {wrong ? (
        <ChosenVsCorrect chosen={<PhraseCell phrase={wrong} />} correct={<PhraseCell phrase={answer} />} />
      ) : (
        <div className="flex flex-col items-start gap-1">
          <PhraseCell phrase={answer} />
        </div>
      )}
      <ExplainLine>{t(`phrase.register.${answer.register}`)}</ExplainLine>
      {wrong && wrong.register !== answer.register && <ExplainLine>{t("phrase.differentRegister")}</ExplainLine>}
    </ExplainNote>
  );
}
