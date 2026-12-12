import homeFaq from "@/content/home/faq.json";

/** Ids of the home FAQ entries, in display order; text: home → faq.items.<id>.question|answer */
export const getHomeFaq = (): string[] => homeFaq.items;
