import { useTranslation } from "next-i18next/pages";
import { ItemKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { getLetter } from "@/lib/content/letters";
import { ArabicText } from "@/components/arabic/arabic-text";
import { ChosenVsCorrect } from "@/features/activities/shared/explain/chosen-vs-correct";
import { LetterContrast } from "@/features/activities/shared/explain/letter-contrast";
import type { ListenItem } from "@/features/activities/listen-pick/items";

function ListenCell({ item }: { item: ListenItem }) {
  const { t } = useTranslation(Namespace.Activities);
  return (
    <>
      <ArabicText text={item.arabic} size="lg" className="leading-tight" respectHarakatSetting />
      <span className="text-sm font-semibold">{item.hintKey ? t(item.hintKey) : item.hintText}</span>
    </>
  );
}

/** What was heard next to what was picked (letters also get the look-alike difference). */
export function ListenFeedback({ target, chosen }: { target: ListenItem; chosen?: ListenItem }) {
  const { t } = useTranslation(Namespace.Feedback);
  if (!chosen || chosen.id === target.id) return null;
  const heardLetter = target.kind === ItemKind.Letter ? getLetter(target.id) : undefined;
  const pickedLetter = chosen.kind === ItemKind.Letter ? getLetter(chosen.id) : undefined;
  if (heardLetter && pickedLetter) {
    return <LetterContrast correct={heardLetter} chosen={pickedLetter} correctLabel={t("vs.heard")} />;
  }
  return (
    <ChosenVsCorrect
      correctLabel={t("vs.heard")}
      chosen={<ListenCell item={chosen} />}
      correct={<ListenCell item={target} />}
    />
  );
}
