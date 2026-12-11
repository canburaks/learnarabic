import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";

const Theme = { Light: "light", Dark: "dark" } as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useTranslation(Namespace.Common);
  const isDark = resolvedTheme === Theme.Dark;
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-10 md:size-8"
      aria-label={t("theme.toggle")}
      onClick={() => setTheme(isDark ? Theme.Light : Theme.Dark)}
    >
      <SunIcon className="scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
      <MoonIcon className="absolute scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
    </Button>
  );
}
