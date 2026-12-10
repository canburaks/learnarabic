import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { ArabicText } from "@/components/arabic/arabic-text";

export function BrandMark() {
  const { t } = useTranslation(Namespace.Common);
  return (
    <Link href={Routes.home()} className="group flex items-center gap-2.5" aria-label={t("brand.name")}>
      <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-xl shadow-sm transition-transform group-hover:rotate-[-6deg]">
        <ArabicText text={t("brand.glyph")} size="sm" className="leading-none" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-semibold tracking-tight">{t("brand.name")}</span>
        <span className="text-muted-foreground hidden text-xs sm:block">{t("brand.tagline")}</span>
      </span>
    </Link>
  );
}
