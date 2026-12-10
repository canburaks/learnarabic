import { useTranslation } from "next-i18next/pages";
import type { WordEntry } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { wordNamespace } from "@/lib/content/words";
import { useSettingsStore } from "@/stores/settings-store";

/** Meaning (+ transliteration when the learner wants it) of a vocabulary word. */
export function WordCaption({ word }: { word: WordEntry }) {
  const { t } = useTranslation(Namespace.Activities);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const ns = wordNamespace(word.collection);
  return (
    <div className="flex flex-col items-center gap-0.5 text-center">
      <span className="text-lg font-semibold">{t(`${ns}:${word.id}.meaning`)}</span>
      {shouldShowTransliteration && (
        <span className="text-muted-foreground text-sm italic">{t(`${ns}:${word.id}.translit`)}</span>
      )}
    </div>
  );
}
