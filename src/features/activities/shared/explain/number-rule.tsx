import { useTranslation } from "next-i18next/pages";
import type { NumberItem } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { ExplainLine, ExplainNote } from "@/features/activities/shared/explain/explain-note";

const MULTI_DIGIT_LENGTH = 2;

function NumberCell({ item }: { item: NumberItem }) {
  return (
    <>
      <ArabicText text={item.digits} size="lg" className="leading-tight" />
      <span className="text-sm font-semibold tabular-nums">{item.value}</span>
      {item.word && <ArabicText text={item.word} size="sm" respectHarakatSetting />}
    </>
  );
}

/** Digit = value (= word); on a miss, both numbers side by side and the digit-system note. */
export function NumberRule({ target, chosen }: { target: NumberItem; chosen?: NumberItem }) {
  const { t } = useTranslation(Namespace.Feedback);
  const wrong = chosen && chosen.id !== target.id ? chosen : undefined;
  return (
    <ExplainNote>
      {wrong ? (
        <ChosenVsCorrect chosen={<NumberCell item={wrong} />} correct={<NumberCell item={target} />} />
      ) : (
        <span className="flex flex-wrap items-center gap-x-2">
          <NumberCell item={target} />
        </span>
      )}
      <ExplainLine>{t("number.system")}</ExplainLine>
      {[...target.digits].length >= MULTI_DIGIT_LENGTH && <ExplainLine>{t("number.digitRule")}</ExplainLine>}
    </ExplainNote>
  );
}
