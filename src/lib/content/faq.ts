import homeFaq from "@/content/home/faq.json";

/** Ids of the home FAQ entries, in display order; text: home → faq.items.<id>.question|answer */
export const getHomeFaq = (): string[] => homeFaq.items;

/**
 * FAQ entries of every section page; text: section-<id> → page.faq.<id>.question|answer.
 * Ids are positional because each locale asks its own audience's questions.
 */
export const SECTION_FAQ_IDS = ["q1", "q2", "q3", "q4"] as const;
