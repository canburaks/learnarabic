import { useEffect, useReducer } from "react";
import type { Letter, LetterPosition } from "@/types/content";
import { presentationChar } from "@/lib/arabic/shaping";
import { type GlyphOutline, getGlyphOutline, loadGlyphFont } from "@/lib/glyph/glyph-path";

/** presentation char → outline (null = font has no glyph / failed to load). */
const OUTLINE_CACHE = new Map<string, GlyphOutline | null>();

/** Fills the cache for every missing char (one shared font fetch). */
const ensureOutlines = async (chars: readonly string[]): Promise<void> => {
  const missing = chars.filter((c) => !OUTLINE_CACHE.has(c));
  if (missing.length === 0) return;
  try {
    const font = await loadGlyphFont();
    missing.forEach((c) => OUTLINE_CACHE.set(c, getGlyphOutline(font, c)));
  } catch {
    missing.forEach((c) => OUTLINE_CACHE.set(c, null));
  }
};

export interface GlyphOutlineResult {
  /** Resolved outline, or null when unavailable. */
  outline: GlyphOutline | null;
  /** true until the font finished loading for this form. */
  isLoading: boolean;
}

/** Loads vector outlines for several presentation chars at once. */
const useOutlineChars = (chars: ReadonlyArray<string | undefined>): GlyphOutlineResult[] => {
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  const key = chars.map((c) => c ?? "").join("|");

  useEffect(() => {
    let isCancelled = false;
    const wanted = key.split("|").filter(Boolean);
    ensureOutlines(wanted).then(() => {
      if (!isCancelled) refresh();
    });
    return () => {
      isCancelled = true;
    };
  }, [key]);

  return chars.map((char) => {
    if (!char) return { outline: null, isLoading: false };
    const cached = OUTLINE_CACHE.get(char);
    return { outline: cached ?? null, isLoading: cached === undefined };
  });
};

/** Vector outline of a letter form (shared cache, one font fetch). */
export const useGlyphOutline = (letter: Letter, position: LetterPosition): GlyphOutlineResult =>
  useOutlineChars([presentationChar(letter, position)])[0];

/** Outlines for several letters in the same position (hook-safe for variable lists). */
export const useGlyphOutlines = (letters: readonly Letter[], position: LetterPosition): GlyphOutlineResult[] =>
  useOutlineChars(letters.map((l) => presentationChar(l, position)));
