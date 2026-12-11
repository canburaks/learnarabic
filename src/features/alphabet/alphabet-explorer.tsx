import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { getCoreLetters, getSupplementaryLetters } from "@/lib/content/letters";
import { AlphabetFilter, matchesFilter } from "@/features/alphabet/alphabet-filters";
import { DEFAULT_FAMILY_ID, ExplorerToolbar } from "@/features/alphabet/explorer-toolbar";
import { LetterGrid } from "@/features/alphabet/letter-grid";

/** Filterable grid of every letter, viewable in any positional form. */
export function AlphabetExplorer() {
  const { t } = useTranslation(Namespace.Alphabet);
  const [filter, setFilter] = useState<AlphabetFilter>(AlphabetFilter.All);
  const [familyId, setFamilyId] = useState(DEFAULT_FAMILY_ID);
  const [view, setView] = useState<LetterPosition>(LetterPosition.Isolated);

  const core = getCoreLetters().filter((l) => matchesFilter(l, filter, familyId));
  const supplementary = getSupplementaryLetters().filter((l) => matchesFilter(l, filter, familyId));

  return (
    <div className="flex flex-col gap-8">
      <ExplorerToolbar
        filter={filter}
        onFilterChange={setFilter}
        familyId={familyId}
        onFamilyChange={setFamilyId}
        view={view}
        onViewChange={setView}
      />
      {/* The form chips above already carry the colour key, so no second legend here. */}
      {/* Result count opens the results, separated from the filters by a rule. */}
      <div className="-mt-2 border-t pt-4">
        <span aria-live="polite" className="text-sm font-medium text-muted-foreground tabular-nums">
          {t("explorer.count", { count: core.length + supplementary.length })}
        </span>
      </div>
      {core.length + supplementary.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">{t("explorer.empty")}</p>
      )}
      <LetterGrid letters={core} view={view} title={t("explorer.coreTitle")} />
      <LetterGrid
        letters={supplementary}
        view={view}
        title={t("explorer.supplementaryTitle")}
        hint={t("explorer.supplementaryHint")}
      />
    </div>
  );
}
