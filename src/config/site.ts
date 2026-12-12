/** Browser UI colour (matches the brand tile in public/icon.svg). */
export const THEME_COLOR = "#00484d";

/** External links shown in the site chrome. */
export const SiteLinks = {
  Author: "https://webmeister.org",
  X: "https://x.com/cbsofyalioglu",
  GitHub: "https://github.com/canburaks/learnarabic",
} as const;

/**
 * Absolute site origin for canonical, hreflang, og:url and the sitemap. NEXT_PUBLIC_SITE_URL
 * overrides it. `public/robots.txt` repeats the production origin (checked by the validator).
 */
export const PRODUCTION_URL = "https://learnarabic.webmeister.org";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || PRODUCTION_URL;

/** Open Graph locale codes per app locale. */
export const OG_LOCALES = {
  tr: "tr_TR",
  en: "en_US",
} as const;

/** hreflang value for the language-neutral fallback. */
export const HREFLANG_DEFAULT = "x-default";

/** robots meta value for pages search engines should not list (their links are still followed). */
export const ROBOTS_NOINDEX = "noindex, follow";
