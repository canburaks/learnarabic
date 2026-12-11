import { useTranslation } from "next-i18next/pages";
import type { Letter, LetterPosition } from "@/types/content";
import { LETTER_POSITIONS, LetterPosition as Position } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { getCoreLetters } from "@/lib/content/letters";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LetterForm } from "@/components/arabic/letter-form";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";
import { AlphabetFilter } from "@/features/alphabet/alphabet-filters";

interface ExplorerToolbarProps {
  filter: AlphabetFilter;
  onFilterChange: (filter: AlphabetFilter) => void;
  familyId: string;
  onFamilyChange: (familyId: string) => void;
  view: LetterPosition;
  onViewChange: (view: LetterPosition) => void;
}

const FAMILIES: Array<{ id: string; members: Letter[] }> = getCoreLetters().reduce<
  Array<{ id: string; members: Letter[] }>
>((groups, letter) => {
  const group = groups.find((g) => g.id === letter.family);
  if (group) group.members.push(letter);
  else groups.push({ id: letter.family, members: [letter] });
  return groups;
}, []);

export const DEFAULT_FAMILY_ID = FAMILIES[0]?.id ?? "";

export function ExplorerToolbar({
  filter,
  onFilterChange,
  familyId,
  onFamilyChange,
  view,
  onViewChange,
}: ExplorerToolbarProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {t("filters.label")}
        </span>
        <ToggleGroup
          type="single"
          variant="outline"
          value={filter}
          onValueChange={(v) => v && onFilterChange(v as AlphabetFilter)}
          aria-label={t("filters.label")}
          className="flex-wrap"
        >
          {Object.values(AlphabetFilter).map((f) => (
            <ToggleGroupItem key={f} value={f}>
              {t(`filters.${f}`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {filter === AlphabetFilter.Family && (
          <ToggleGroup
            type="single"
            variant="outline"
            value={familyId}
            onValueChange={(v) => v && onFamilyChange(v)}
            aria-label={t("filters.familyLabel")}
            className="mt-1 flex-wrap"
          >
            {FAMILIES.map((family) => (
              <ToggleGroupItem
                key={family.id}
                value={family.id}
                className="h-10 gap-2 px-3"
                aria-label={family.members.map((m) => m.translit).join(" ")}
              >
                {family.members.map((m) => (
                  <LetterForm
                    key={m.id}
                    letter={m}
                    position={Position.Isolated}
                    size="base"
                    isColored={false}
                    className="leading-none"
                  />
                ))}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t("view.label")}</span>
        <ToggleGroup
          type="single"
          variant="outline"
          value={view}
          onValueChange={(v) => v && onViewChange(v as LetterPosition)}
          aria-label={t("view.label")}
          className="flex-wrap"
        >
          {LETTER_POSITIONS.map((p) => (
            <ToggleGroupItem key={p} value={p} className="gap-2">
              <PositionBadge position={p} />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="text-sm text-pretty text-muted-foreground">{t("view.hint")}</p>
      </div>
    </div>
  );
}
