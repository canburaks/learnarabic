import type { ItemKind } from "@/types/content";

/**
 * Mastery keys identify a learnable item, optionally narrowed by a variant
 * (e.g. a letter's position): "letter:ba", "letter:ba:initial", "word:kitab".
 */
export const itemKey = (kind: ItemKind, id: string, variant?: string): string =>
  variant ? `${kind}:${id}:${variant}` : `${kind}:${id}`;
