import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { ArabicText } from "@/components/arabic/arabic-text";

export function BrandMark() {
  const { t } = useTranslation(Namespace.Common);
  return (
    <Link href={Routes.home()} className="group flex items-center gap-2.5" aria-label={t("brand.name")}>
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:rotate-[-6deg]">
        {/* Fixed size: the logo does not follow the learner's Arabic size setting. */}
        <ArabicText text={t("brand.glyph")} size="sm" className="text-xl leading-none" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-semibold tracking-tight">{t("brand.name")}</span>
        <span className="hidden text-xs text-muted-foreground sm:block">{t("brand.tagline")}</span>
      </span>
    </Link>
  );
}
