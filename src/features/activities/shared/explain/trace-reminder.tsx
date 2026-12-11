import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { useLetterName } from "@/features/lesson-blocks/text/use-content-text";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";
import { PositionRule } from "@/features/activities/shared/explain/position-rule";
import { useDotsLabel } from "@/features/activities/shared/explain/use-dots-label";

/** After tracing: dots reminder; on a miss, also the joining rule of the form that was drawn. */
export function TraceReminder({
  letter,
  position,
  isCorrect,
}: {
  letter: Letter;
  position: LetterPosition;
  isCorrect: boolean;
}) {
  const { t } = useTranslation(Namespace.Feedback);
  const { t: tc } = useTranslation(Namespace.Common);
  const nameOf = useLetterName();
  const dotsOf = useDotsLabel();
  return (
    <ExplainNote>
      <ExplainLine>
        {t("trace.reminder", { letter: nameOf(letter), position: tc(`positions.${position}`), dots: dotsOf(letter) })}
      </ExplainLine>
      {!isCorrect && <PositionRule letter={letter} position={position} />}
    </ExplainNote>
  );
}
