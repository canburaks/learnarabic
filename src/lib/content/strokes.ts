import type { LetterPosition, LetterStrokes, StrokesFile } from "@/types/content";
import alifStrokes from "@/content/strokes/alif.json";
import baStrokes from "@/content/strokes/ba.json";
import jimStrokes from "@/content/strokes/jim.json";
import dalStrokes from "@/content/strokes/dal.json";
import raStrokes from "@/content/strokes/ra.json";
import sinStrokes from "@/content/strokes/sin.json";
import sadStrokes from "@/content/strokes/sad.json";
import ttaStrokes from "@/content/strokes/tta.json";
import aynStrokes from "@/content/strokes/ayn.json";
import faStrokes from "@/content/strokes/fa.json";
import kafStrokes from "@/content/strokes/kaf.json";
import lamStrokes from "@/content/strokes/lam.json";
import mimStrokes from "@/content/strokes/mim.json";
import nunStrokes from "@/content/strokes/nun.json";
import haStrokes from "@/content/strokes/ha.json";
import wawStrokes from "@/content/strokes/waw.json";
import yaStrokes from "@/content/strokes/ya.json";
import hamzaStrokes from "@/content/strokes/hamza.json";

/**
 * Typical handwriting stroke sequences per letter form (one JSON file per
 * letter family; authored with scripts/strokes/plan.mjs). Coordinates share
 * the glyph frame of `getGlyphOutline` (font units, baseline y = 1000).
 */
const FILES: StrokesFile[] = [
  alifStrokes,
  baStrokes,
  jimStrokes,
  dalStrokes,
  raStrokes,
  sinStrokes,
  sadStrokes,
  ttaStrokes,
  aynStrokes,
  faStrokes,
  kafStrokes,
  lamStrokes,
  mimStrokes,
  nunStrokes,
  haStrokes,
  wawStrokes,
  yaStrokes,
  hamzaStrokes,
] as unknown as StrokesFile[];

const ALL: StrokesFile = Object.assign({}, ...FILES);

const strokesKey = (letterId: string, position: LetterPosition): string => `${letterId}:${position}`;

export const getLetterStrokes = (letterId: string, position: LetterPosition): LetterStrokes | undefined =>
  ALL[strokesKey(letterId, position)];

export const getAllLetterStrokes = (): StrokesFile => ALL;
