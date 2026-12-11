import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { analyzeText, toRenderClusters } from "@/lib/arabic/shaping";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { LetterContrast } from "@/features/activities/shared/explain/letter-contrast";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import type { FindLetterQuestion } from "@/features/activities/find-letter/generate";
import { WRONG_TAP_SEPARATOR } from "@/features/activities/find-letter/find-letter-question";

interface FindLetterFeedbackProps {
  question: FindLetterQuestion;
  /** Wrong-tap cluster ids as submitted by the question view. */
  wrongIndexes: string | null;
  isCorrect: boolean;
}

/** Which forms the letter took in this word, and — after a wrong tap — what the tapped letter really was. */
export function FindLetterFeedback({ question, wrongIndexes, isCorrect }: FindLetterFeedbackProps) {
  const { t } = useTranslation(Namespace.Feedback);
  const { t: tc } = useTranslation(Namespace.Common);
  const nameOf = useLetterName();
  const clusters = toRenderClusters(analyzeText(question.word.ar));
  const clusterAt = (index: number) => clusters.find((c) => c[0].index === index);
  const positions = [...new Set(question.targetIndexes.map((i) => clusterAt(i)?.[0].position).filter(Boolean))];
  const tapped: Letter | undefined = wrongIndexes
    ?.split(WRONG_TAP_SEPARATOR)
    .map((i) => clusterAt(Number(i))?.[0].letter)
    .find((l): l is Letter => Boolean(l) && l?.id !== question.letter.id);

  return (
    <ExplainNote>
      <ExplainLine>
        {t("findLetter.forms", {
          letter: nameOf(question.letter),
          positions: positions.map((p) => tc(`positions.${p}`)).join(", "),
        })}
      </ExplainLine>
      {tapped && (
        <>
          <ExplainLine>
            {t("findLetter.wrongTap", { letter: nameOf(question.letter), other: nameOf(tapped) })}
          </ExplainLine>
          <LetterContrast correct={question.letter} chosen={tapped} />
        </>
      )}
      {!isCorrect && !tapped && (
        <ExplainLine>{t("findLetter.missed", { letter: nameOf(question.letter) })}</ExplainLine>
      )}
    </ExplainNote>
  );
}
