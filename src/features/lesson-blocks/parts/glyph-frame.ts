import type { GlyphOutline } from "@/lib/glyph/glyph-path";
import { type Box, parseViewBox, formatViewBox, unionBoxes } from "@/lib/glyph/outline-geometry";

export interface AlignedOutline {
  d: string;
  /** Horizontal shift (font units) that right-aligns the glyph with its siblings. */
  dx: number;
}

export interface AlignedFrame {
  viewBox: string;
  box: Box;
  outlines: Array<AlignedOutline | null>;
}

/**
 * Puts several outlines in one shared coordinate frame: same baseline, right edges aligned
 * (Arabic reads right-to-left), so look-alike letters are directly comparable.
 */
export const alignOutlines = (outlines: ReadonlyArray<GlyphOutline | null>): AlignedFrame | null => {
  const present = outlines.filter((o): o is GlyphOutline => Boolean(o));
  if (present.length === 0) return null;
  const boxes = present.map((o) => parseViewBox(o.viewBox));
  const right = Math.max(...boxes.map((b) => b.x + b.width));
  const shifted = boxes.map((b) => ({ ...b, x: b.x + (right - (b.x + b.width)) }));
  const box = unionBoxes(shifted);
  return {
    viewBox: formatViewBox(box),
    box,
    outlines: outlines.map((o) => {
      if (!o) return null;
      const b = parseViewBox(o.viewBox);
      return { d: o.d, dx: right - (b.x + b.width) };
    }),
  };
};
