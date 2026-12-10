import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { DEFAULT_LOCALE, Namespace } from "@/config/i18n";

/**
 * Load translations for getStaticProps. `common` is always included.
 * Usage: `props: { ...(await loadTranslations(locale, [Namespace.Home])) }`
 */
export const loadTranslations = (locale: string | undefined, namespaces: readonly string[] = []) =>
  serverSideTranslations(locale ?? DEFAULT_LOCALE, [
    ...new Set<string>([Namespace.Common, ...namespaces]),
  ]);
