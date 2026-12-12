import { LOCALES, type Locale } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { ALL_ACTIVITY_TYPES } from "@/features/practice/constants";
import { getLessonSequence, getSections } from "@/lib/content/curriculum";
import { getLetterIds } from "@/lib/content/letters";
import { absoluteUrl } from "@/lib/seo/urls";

/**
 * Indexable paths of one locale, from the same data as each page's getStaticPaths.
 * Today and Progress are left out: they only show the visitor's own browser data.
 */
const indexablePaths = (locale: Locale): string[] => [
  Routes.home(),
  Routes.learn(),
  ...getSections(locale).map((s) => Routes.section(s.id)),
  ...getLessonSequence(locale).map((l) => Routes.lesson(l.sectionId, l.lessonId)),
  Routes.alphabet(),
  ...getLetterIds().map(Routes.letter),
  Routes.practice(),
  ...ALL_ACTIVITY_TYPES.map(Routes.practiceActivity),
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
