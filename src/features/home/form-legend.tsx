import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { LETTER_POSITIONS } from "@/types/content";
import { FORM_BG_CLASS } from "@/components/arabic/form-color";
import { cn } from "@/lib/utils";

/** Legend for the positional-form colour code. */
export function FormLegend({ className }: { className?: string }) {
  const { t } = useTranslation(Namespace.Common);
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-2 text-sm", className)} aria-label={t("forms.legend")}>
      {LETTER_POSITIONS.map((p) => (
        <li key={p} className="flex items-center gap-2">
          <span className={cn("size-2.5 rounded-full", FORM_BG_CLASS[p])} />
          {t(`positions.${p}`)}
        </li>
      ))}
    </ul>
  );
}
