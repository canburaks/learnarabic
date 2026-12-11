import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { SiteLinks } from "@/config/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, XIcon } from "@/components/common/brand-icons";

const SOCIAL_LINKS = [
  { key: "x", href: SiteLinks.X, Icon: XIcon },
  { key: "github", href: SiteLinks.GitHub, Icon: GitHubIcon },
] as const;

export function SiteFooter() {
  const { t } = useTranslation(Namespace.Common);
  return (
    <footer className="border-t py-8 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:justify-between">
        <span>{t("footer.note")}</span>
        <span>{t("footer.fonts")}</span>
      </div>
      <p className="mt-6 px-4 text-center">
        <a
          href={SiteLinks.Author}
          target="_blank"
          rel="noopener"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {t("footer.credit")}
        </a>
      </p>
      <nav aria-label={t("footer.social.label")} className="mt-3 flex justify-center gap-1">
        {SOCIAL_LINKS.map(({ key, href, Icon }) => (
          <Button key={key} variant="ghost" size="icon" asChild className="hover:text-foreground">
            <a
              href={href}
              target="_blank"
              rel="noopener"
              aria-label={t(`footer.social.${key}`)}
              title={t(`footer.social.${key}`)}
            >
              <Icon className="size-4" />
            </a>
          </Button>
        ))}
      </nav>
    </footer>
  );
}
