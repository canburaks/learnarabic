import curriculumFile from "@/content/curriculum.json";
import scriptBasics from "@/content/sections/script-basics.json";
import letterFamilies from "@/content/sections/letter-families.json";
import specialForms from "@/content/sections/special-forms.json";
import vowels from "@/content/sections/vowels.json";
import sunMoon from "@/content/sections/sun-moon.json";
import numbers from "@/content/sections/numbers.json";
import readingPractice from "@/content/sections/reading-practice.json";
import survivalPhrases from "@/content/sections/survival-phrases.json";
import type { CurriculumFile, Lesson, LessonFile, Section, SectionFile, SectionMeta } from "@/types/content";
import { BLOCK_MINUTES } from "@/config/learning";
import { LOCALES, type Locale } from "@/config/i18n";

/** Register every section file here (id must match curriculum.json). */
const SECTION_FILES: SectionFile[] = [
  scriptBasics,
  letterFamilies,
  specialForms,
  vowels,
  sunMoon,
  numbers,
  readingPractice,
  survivalPhrases,
] as unknown as SectionFile[];

const FILE_BY_ID = new Map(SECTION_FILES.map((s) => [s.id, s]));

/** Beginner-paced estimate, rounded to whole minutes (never hand-written in JSON). */
export const estimateLessonMinutes = (lesson: LessonFile): number =>
  Math.max(1, Math.round(lesson.blocks.reduce((sum, b) => sum + BLOCK_MINUTES[b.type], 0)));

/** True when content tagged with `audiences` is meant for learners of this locale (untagged = everyone). */
export const isForAudience = (audiences: readonly Locale[] | undefined, locale: Locale): boolean =>
  !audiences || audiences.includes(locale);

/** A lesson as one audience sees it: foreign-audience blocks removed, minutes recomputed. */
const forAudience = (lesson: LessonFile, locale: Locale): Lesson => {
  const visible = { ...lesson, blocks: lesson.blocks.filter((b) => isForAudience(b.audiences, locale)) };
  return { ...visible, minutes: estimateLessonMinutes(visible) };
};

const META = (curriculumFile as CurriculumFile).sections;

const buildSections = (locale: Locale): Section[] =>
  META.map((meta) => ({
    ...meta,
    lessons: (FILE_BY_ID.get(meta.id)?.lessons ?? [])
      .filter((l) => isForAudience(l.audiences, locale))
      .map((l) => forAudience(l, locale)),
  }));

/** Every section with ALL lessons and blocks, untagged by audience (validator / tooling only). */
export const getAllSectionsUnfiltered = (): Array<SectionMeta & { lessons: LessonFile[] }> =>
  META.map((meta) => ({ ...meta, lessons: FILE_BY_ID.get(meta.id)?.lessons ?? [] }));

const SECTIONS = new Map<Locale, Section[]>(LOCALES.map((locale) => [locale, buildSections(locale)]));

/** Every section with the lessons and blocks this locale's learners see. */
export const getSections = (locale: Locale): Section[] => SECTIONS.get(locale) ?? [];
export const getSection = (id: string, locale: Locale): Section | undefined =>
  getSections(locale).find((s) => s.id === id);

export const getLesson = (sectionId: string, lessonId: string, locale: Locale): Lesson | undefined =>
  getSection(sectionId, locale)?.lessons.find((l) => l.id === lessonId);

/** Globally unique lesson key, used for progress tracking. */
export const lessonKey = (sectionId: string, lessonId: string) => `${sectionId}/${lessonId}`;

export interface LessonRef {
  sectionId: string;
  lessonId: string;
}

/** Flat, ordered list of every lesson this locale's learners see. */
export const getLessonSequence = (locale: Locale): LessonRef[] =>
  getSections(locale).flatMap((s) => s.lessons.map((l) => ({ sectionId: s.id, lessonId: l.id })));

export const getAdjacentLessons = (sectionId: string, lessonId: string, locale: Locale) => {
  const seq = getLessonSequence(locale);
  const i = seq.findIndex((r) => r.sectionId === sectionId && r.lessonId === lessonId);
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i >= 0 ? seq[i + 1] : undefined };
};

/** Sections without block payloads — for overview pages (keeps page props small). */
export const getSectionSummaries = (locale: Locale): Section[] =>
  getSections(locale).map((s) => ({ ...s, lessons: s.lessons.map((l) => ({ ...l, blocks: [] })) }));
