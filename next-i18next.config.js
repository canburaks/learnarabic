// @ts-check
/**
 * next-i18next configuration (Pages Router API, v16: `next-i18next/pages`).
 * Turkish is the primary locale; English is the secondary locale.
 * Locale codes are mirrored in `src/config/i18n.ts` (single source for app code).
 *
 * @type {import('next-i18next/pages').UserConfig}
 */
module.exports = {
  i18n: {
    defaultLocale: "tr",
    locales: ["tr", "en"],
    localeDetection: false,
  },
  defaultNS: "common",
  // No runtime fallback: `pnpm validate:content` guarantees tr/en key parity,
  // and a fallback would ship both languages in every English page's data.
  fallbackLng: false,
  reloadOnPrerender: process.env.NODE_ENV === "development",
  localePath:
    typeof window === "undefined"
      ? // eslint-disable-next-line @typescript-eslint/no-require-imports
        require("path").resolve("./public/locales")
      : "/locales",
};
