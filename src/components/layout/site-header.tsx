import { BrandMark } from "@/components/layout/brand-mark";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SettingsSheet } from "@/components/layout/settings-sheet";
import type { PageLocalesProps } from "@/components/layout/site-layout";

export function SiteHeader({ pageLocales }: PageLocalesProps) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <MobileNav />
        <BrandMark />
        <div className="ml-6 hidden md:block">
          <MainNav />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <LocaleSwitcher pageLocales={pageLocales} />
          <ThemeToggle />
          <SettingsSheet />
        </div>
      </div>
    </header>
  );
}
