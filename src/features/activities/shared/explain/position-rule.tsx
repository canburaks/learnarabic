import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { LetterPosition as Pos } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { isNonConnector } from "@/lib/content/letters";
import { LetterForm } from "@/components/arabic/letter-form";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";

interface PositionRuleProps {
  letter: Letter;
  position: LetterPosition;
  /** Letter just before this one in the word, when known. */
  previous?: Letter;
  /** Form the learner picked (wrong answers): shown beside the correct one. */
  chosen?: LetterPosition;
}

function FormCell({ letter, position }: { letter: Letter; position: LetterPosition }) {
  const { t } = useTranslation(Namespace.Common);
  return (
    <>
      <LetterForm letter={letter} position={position} size="lg" className="leading-none" />
      <span className="text-sm font-semibold">{t(`positions.${position}`)}</span>
    </>
  );
}

const STARTS_FRESH: readonly LetterPosition[] = [Pos.Initial, Pos.Isolated];

/**
 * Names the joining rule behind a position: what the form connects to, and why a
 * non-connecting neighbour (ر ا د …) makes the next letter start fresh.
 */
export function PositionRule({ letter, position, previous, chosen }: PositionRuleProps) {
  const { t } = useTranslation(Namespace.Feedback);
  const { t: tc } = useTranslation(Namespace.Common);
  const nameOf = useLetterName();
  const wrongChosen = chosen !== undefined && chosen !== position ? chosen : undefined;
  return (
    <ExplainNote>
      {wrongChosen && (
        <ChosenVsCorrect
          chosen={<FormCell letter={letter} position={wrongChosen} />}
          correct={<FormCell letter={letter} position={position} />}
        />
      )}
      {wrongChosen && (
        <ExplainLine>
          {t("position.mismatch", {
            letter: nameOf(letter),
            correct: tc(`positions.${position}`),
            chosen: tc(`positions.${wrongChosen}`),
          })}
        </ExplainLine>
      )}
      <ExplainLine>{t(`position.rule.${position}`)}</ExplainLine>
      {previous && isNonConnector(previous) && STARTS_FRESH.includes(position) && (
        <ExplainLine>{t("position.afterNonConnector", { previous: nameOf(previous) })}</ExplainLine>
      )}
      {isNonConnector(letter) && <ExplainLine>{t("position.nonConnector", { letter: nameOf(letter) })}</ExplainLine>}
    </ExplainNote>
  );
}
