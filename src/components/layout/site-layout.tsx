import type { ReactNode } from "react";
import type { Locale } from "@/config/i18n";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

/**
 * Optional page prop: the locales this page exists in. Audience-only lessons exist in one
 * locale only; the locale switcher then sends the other audience to the section page.
 */
export interface PageLocalesProps {
  pageLocales?: Locale[];
}

export function SiteLayout({ children, pageLocales }: { children: ReactNode } & PageLocalesProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader pageLocales={pageLocales} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
