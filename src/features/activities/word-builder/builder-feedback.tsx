import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { getLetter } from "@/lib/content/letters";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { LetterContrast } from "@/features/activities/shared/explain/letter-contrast";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";

interface BuilderFeedbackProps {
  /** Letter ids the word needs, in order. */
  target: string[];
  pickedLetterIds: string[];
}

/** Names the first wrong tile (with the look-alike difference) or the length mismatch. */
export function BuilderFeedback({ target, pickedLetterIds }: BuilderFeedbackProps) {
  const { t } = useTranslation(Namespace.Feedback);
  const nameOf = useLetterName();
  const mismatchAt = target.findIndex((id, i) => pickedLetterIds[i] !== undefined && pickedLetterIds[i] !== id);
  const correct = mismatchAt >= 0 ? getLetter(target[mismatchAt]) : undefined;
  const chosen = mismatchAt >= 0 ? getLetter(pickedLetterIds[mismatchAt]) : undefined;
  const lengthKey = pickedLetterIds.length < target.length ? "wordBuilder.tooShort" : "wordBuilder.tooLong";

  return (
    <ExplainNote>
      {correct && chosen ? (
        <>
          <ExplainLine>
            {t("wordBuilder.wrongLetter", { n: mismatchAt + 1, correct: nameOf(correct), chosen: nameOf(chosen) })}
          </ExplainLine>
          <LetterContrast correct={correct} chosen={chosen} />
        </>
      ) : (
        <ExplainLine>{t(lengthKey, { total: target.length, count: pickedLetterIds.length })}</ExplainLine>
      )}
      <ExplainLine>{t("wordBuilder.joinsNote")}</ExplainLine>
    </ExplainNote>
  );
}
