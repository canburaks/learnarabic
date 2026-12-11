import { useMemo } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Namespace } from "@/config/i18n";
import { ArabicText } from "@/components/arabic/arabic-text";
import { getFamilyGroups } from "@/features/practice/lib/content-sets";

interface LetterSetPickerProps {
  letterIds: string[];
  onChange: (letterIds: string[]) => void;
}

/** Choose letters by family (look-alike groups such as ب ت ث). */
export function LetterSetPicker({ letterIds, onChange }: LetterSetPickerProps) {
  const { t } = useTranslation(Namespace.Practice);
  const groups = useMemo(() => getFamilyGroups(), []);
  const selected = new Set(letterIds);
  const activeFamilies = groups.filter((g) => g.letters.every((l) => selected.has(l.id))).map((g) => g.family);

  const onFamiliesChange = (families: string[]) =>
    onChange(groups.filter((g) => families.includes(g.family)).flatMap((g) => g.letters.map((l) => l.id)));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => onFamiliesChange(groups.map((g) => g.family))}>
          {t("config.letters.all")}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => onFamiliesChange([])}>
          {t("config.letters.none")}
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums">
          {t("config.letters.count", { count: letterIds.length })}
        </span>
      </div>
      <ToggleGroup
        type="multiple"
        variant="outline"
        aria-label={t("config.letters.title")}
        value={activeFamilies}
        onValueChange={onFamiliesChange}
        className="flex-wrap"
      >
        {groups.map((g) => (
          <ToggleGroupItem
            key={g.family}
            value={g.family}
            className="min-h-12 min-w-12 px-3 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            <ArabicText text={g.letters.map((l) => l.char).join(" ")} size="base" />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
