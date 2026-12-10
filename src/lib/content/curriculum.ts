import curriculumFile from "@/content/curriculum.json";
import scriptBasics from "@/content/sections/script-basics.json";
import letterFamilies from "@/content/sections/letter-families.json";
import specialForms from "@/content/sections/special-forms.json";
import vowels from "@/content/sections/vowels.json";
import sunMoon from "@/content/sections/sun-moon.json";
import numbers from "@/content/sections/numbers.json";
import readingPractice from "@/content/sections/reading-practice.json";
import survivalPhrases from "@/content/sections/survival-phrases.json";
import type { CurriculumFile, Lesson, LessonFile, Section, SectionFile } from "@/types/content";
import { BLOCK_MINUTES } from "@/config/learning";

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

const SECTIONS: Section[] = (curriculumFile as CurriculumFile).sections.map((meta) => ({
  ...meta,
  lessons: (FILE_BY_ID.get(meta.id)?.lessons ?? []).map((l) => ({ ...l, minutes: estimateLessonMinutes(l) })),
}));
const SECTION_BY_ID = new Map(SECTIONS.map((s) => [s.id, s]));

export const getSections = (): Section[] => SECTIONS;
export const getSection = (id: string): Section | undefined => SECTION_BY_ID.get(id);

export const getLesson = (sectionId: string, lessonId: string): Lesson | undefined =>
  SECTION_BY_ID.get(sectionId)?.lessons.find((l) => l.id === lessonId);

/** Globally unique lesson key, used for progress tracking. */
export const lessonKey = (sectionId: string, lessonId: string) => `${sectionId}/${lessonId}`;

export interface LessonRef {
  sectionId: string;
  lessonId: string;
}

/** Flat, ordered list of every lesson in the course. */
export const getLessonSequence = (): LessonRef[] =>
  SECTIONS.flatMap((s) => s.lessons.map((l) => ({ sectionId: s.id, lessonId: l.id })));

export const getAdjacentLessons = (sectionId: string, lessonId: string) => {
  const seq = getLessonSequence();
  const i = seq.findIndex((r) => r.sectionId === sectionId && r.lessonId === lessonId);
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i >= 0 ? seq[i + 1] : undefined };
};

/** Sections without block payloads — for overview pages (keeps page props small). */
export const getSectionSummaries = (): Section[] =>
  SECTIONS.map((s) => ({ ...s, lessons: s.lessons.map((l) => ({ ...l, blocks: [] })) }));
