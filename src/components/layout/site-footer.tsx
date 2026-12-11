import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { SiteLinks } from "@/config/site";

export function SiteFooter() {
  const { t } = useTranslation(Namespace.Common);
  return (
    <footer className="text-muted-foreground border-t py-8 text-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:justify-between">
        <span>{t("footer.note")}</span>
        <span>{t("footer.fonts")}</span>
      </div>
      <p className="mt-6 px-4 text-center">
        <a
          href={SiteLinks.Author}
          target="_blank"
          rel="noopener"
          className="hover:text-foreground underline-offset-4 transition-colors hover:underline"
        >
          {t("footer.credit")}
        </a>
      </p>
    </footer>
  );
}
