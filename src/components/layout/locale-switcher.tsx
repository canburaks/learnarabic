import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { LanguagesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALES, type Locale, Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import type { PageLocalesProps } from "@/components/layout/site-layout";

export function LocaleSwitcher({ pageLocales }: PageLocalesProps) {
  const router = useRouter();
  const { t } = useTranslation(Namespace.Common);
  const changeLocale = (locale: string) => {
    // An audience-only lesson has no page in the other locale: go to its section instead.
    const sectionId = router.query.sectionId;
    if (pageLocales && !pageLocales.includes(locale as Locale) && typeof sectionId === "string")
      return router.push(Routes.section(sectionId), undefined, { locale });
    return router.push({ pathname: router.pathname, query: router.query }, router.asPath, { locale, scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-10 md:h-7" aria-label={t("locale.label")}>
          <LanguagesIcon />
          <span className="uppercase">{router.locale}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={router.locale} onValueChange={changeLocale}>
          {LOCALES.map((locale) => (
            <DropdownMenuRadioItem key={locale} value={locale}>
              {t(`locale.names.${locale}`)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
