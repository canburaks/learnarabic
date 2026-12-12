import { LOCALES, type Locale } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { getSections } from "@/lib/content/curriculum";
import { getCoreLetters } from "@/lib/content/letters";
import { absoluteUrl } from "@/lib/seo/urls";

/**
 * Indexable paths of one locale: the few pages worth ranking. Everything else is noindexed
 * (PageHead `isIndexable={false}`), because a crawler sees little text of its own there:
 * lessons (only the first step is in the HTML; their section page covers the topic), letter
 * variants, practice, Today and Progress. Keep this list and the pages' `isIndexable` in step.
 */
const indexablePaths = (locale: Locale): string[] => [
  Routes.home(),
  Routes.learn(),
  ...getSections(locale).map((s) => Routes.section(s.id)),
  Routes.alphabet(),
  ...getCoreLetters().map((l) => Routes.letter(l.id)),
];

/** sitemap.xml body. Language alternates are declared in each page's head (PageHead). */
export function buildSitemap(): string {
  const urls = LOCALES.flatMap((locale) => indexablePaths(locale).map((path) => absoluteUrl(path, locale)));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
}
