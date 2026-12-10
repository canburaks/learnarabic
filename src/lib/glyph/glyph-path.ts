/**
 * Vector glyph extraction for animated, resolution-independent letter drawing.
 *
 * Loads the Amiri font (WOFF; opentype.js cannot read WOFF2) from /public/fonts
 * and returns SVG path data for a presentation-form code point. Text shaping is
 * NOT done here — always pass a positional presentation-form character
 * (see `presentationChar` in lib/arabic/shaping.ts).
 */
import type { Font } from "opentype.js";

export const GLYPH_FONT_URL = "/fonts/amiri-arabic-400.woff";

let fontPromise: Promise<Font> | null = null;

export const loadGlyphFont = (): Promise<Font> => {
  if (!fontPromise) {
    fontPromise = Promise.all([import("opentype.js"), fetch(GLYPH_FONT_URL)])
      .then(async ([mod, res]) => {
        if (!res.ok) throw new Error(`Font fetch failed: ${res.status}`);
        const parse = (mod as unknown as { parse: (b: ArrayBuffer) => Font }).parse;
        return parse(await res.arrayBuffer());
      })
      .catch((err) => {
        fontPromise = null;
        throw err;
      });
  }
  return fontPromise;
};

export interface GlyphOutline {
  /** SVG path `d` attribute. */
  d: string;
  /** Tight viewBox around the glyph, padded. */
  viewBox: string;
  width: number;
  height: number;
}

const EM = 1000;
const PADDING = 60;

/** Outline for a single (presentation-form) character, in font units. */
export const getGlyphOutline = (font: Font, char: string): GlyphOutline | null => {
  if (!font.charToGlyphIndex(char)) return null;
  const path = font.getPath(char, 0, EM, EM);
  const box = path.getBoundingBox();
  if (!Number.isFinite(box.x1) || box.x2 - box.x1 <= 0) return null;
  const x = box.x1 - PADDING;
  const y = box.y1 - PADDING;
  const width = box.x2 - box.x1 + PADDING * 2;
  const height = box.y2 - box.y1 + PADDING * 2;
  return { d: path.toPathData(2), viewBox: `${x} ${y} ${width} ${height}`, width, height };
};
