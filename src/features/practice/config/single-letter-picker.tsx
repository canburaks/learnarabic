import { useMemo } from "react";
import { useTranslation } from "next-i18next/pages";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { getCoreLetters } from "@/lib/content/letters";

interface SingleLetterPickerProps {
  letterId: string;
  onChange: (letterId: string) => void;
  /** Letters that cannot be used (e.g. no example words yet). */
  disabledIds?: ReadonlySet<string>;
}

export function SingleLetterPicker({ letterId, onChange, disabledIds }: SingleLetterPickerProps) {
  const { t } = useTranslation([Namespace.Practice, Namespace.Letters]);
  const letters = useMemo(() => getCoreLetters(), []);
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      aria-label={t("practice:config.letter.title")}
      value={letterId}
      onValueChange={(next) => next && onChange(next)}
      className="flex-wrap"
    >
      {letters.map((l) => (
        <ToggleGroupItem
          key={l.id}
          value={l.id}
          disabled={disabledIds?.has(l.id)}
          aria-label={t(`letters:${l.id}.name`)}
          className="min-h-12 min-w-12 px-3 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          <ArabicText text={l.char} size="base" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
