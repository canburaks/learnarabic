import { useTranslation } from "next-i18next/pages";
import type { LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { FORM_BG_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";

/** Localised position name with its colour dot. */
export function PositionBadge({ position, className }: { position: LetterPosition; className?: string }) {
  const { t } = useTranslation(Namespace.Common);
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  return (
    <span dir="ltr" className={cn("inline-flex items-center gap-1.5 text-xs font-semibold", className)}>
      <span
        className={cn("size-2.5 rounded-full", shouldColorForms ? FORM_BG_CLASS[position] : "bg-muted-foreground")}
      />
      {t(`positions.${position}`)}
    </span>
  );
}
