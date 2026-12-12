import { DEFAULT_LOCALE, type Locale } from "@/config/i18n";
import { SITE_URL } from "@/config/site";

/** Absolute URL of a path in a locale: the default locale has no prefix, and only its home page ends in "/". */
export function absoluteUrl(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return `${SITE_URL}${path}`;
  return `${SITE_URL}/${locale}${path === "/" ? "" : path}`;
}
