import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { LetterPosition as Pos } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { describeLetterDifference, getAvailablePositions, isNonConnector } from "@/lib/content/letters";
import { LetterForm } from "@/components/arabic/letter-form";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import { useDotsLabel } from "@/features/activities/shared/explain/use-dots-label";

/** A form the letter really has (non-connectors have no initial/medial). */
const formFor = (letter: Letter, position: LetterPosition): LetterPosition =>
  getAvailablePositions(letter).includes(position) ? position : Pos.Isolated;

function LetterCell({ letter, position }: { letter: Letter; position: LetterPosition }) {
  const nameOf = useLetterName();
  const dotsOf = useDotsLabel();
  return (
    <>
      <LetterForm
        letter={letter}
        position={formFor(letter, position)}
        size="lg"
        isColored={false}
        className="leading-none"
      />
      <span className="text-sm font-semibold">{nameOf(letter)}</span>
      <span className="text-xs text-muted-foreground">{dotsOf(letter)}</span>
    </>
  );
}

interface LetterContrastProps {
  correct: Letter;
  chosen: Letter;
  /** Form both letters are drawn in (default: isolated). */
  position?: LetterPosition;
  /** Replaces the "Correct" caption (e.g. "You heard"). */
  correctLabel?: string;
}

/** Wrong letter vs right letter, with the named distinguishing feature. */
export function LetterContrast({ correct, chosen, position = Pos.Isolated, correctLabel }: LetterContrastProps) {
  const { t } = useTranslation(Namespace.Feedback);
  const nameOf = useLetterName();
  const dotsOf = useDotsLabel();
  const diff = describeLetterDifference(correct, chosen);
  const dotParams = { correctDots: dotsOf(correct), chosenDots: dotsOf(chosen) };
  const joiner = isNonConnector(correct) ? chosen : correct;
  const loner = isNonConnector(correct) ? correct : chosen;

  return (
    <ExplainNote>
      <ChosenVsCorrect
        correctLabel={correctLabel}
        chosen={<LetterCell letter={chosen} position={position} />}
        correct={<LetterCell letter={correct} position={position} />}
      />
      <ExplainLine>{t(diff.isSameSkeleton ? "contrast.sameSkeleton" : "contrast.differentSkeleton")}</ExplainLine>
      {diff.isSameSkeleton && diff.isDotCountDifferent && (
        <ExplainLine>{t("contrast.dotCount", dotParams)}</ExplainLine>
      )}
      {diff.isSameSkeleton && !diff.isDotCountDifferent && diff.isDotPositionDifferent && (
        <ExplainLine>{t("contrast.dotPosition", dotParams)}</ExplainLine>
      )}
      {diff.isJoiningDifferent && (
        <ExplainLine>{t("contrast.joining", { joiner: nameOf(joiner), loner: nameOf(loner) })}</ExplainLine>
      )}
    </ExplainNote>
  );
}

/** Short reinforcement after a correct letter answer: name + dots. */
export function LetterReinforce({ letter }: { letter: Letter }) {
  const { t } = useTranslation(Namespace.Feedback);
  const nameOf = useLetterName();
  const dotsOf = useDotsLabel();
  return (
    <ExplainNote>
      <ExplainLine>{t("contrast.reinforce", { letter: nameOf(letter), dots: dotsOf(letter) })}</ExplainLine>
    </ExplainNote>
  );
}
