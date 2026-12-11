/**
 * Lesson block registry: BlockType → component.
 */
import type { BlockRegistry } from "@/features/lesson-blocks/types";
import { BlockType } from "@/types/content";
import { IntroBlock } from "@/features/lesson-blocks/blocks/intro-block";
import { TipBlock } from "@/features/lesson-blocks/blocks/tip-block";
import { LetterSpotlightBlock } from "@/features/lesson-blocks/blocks/letter-spotlight-block";
import { LetterCompareBlock } from "@/features/lesson-blocks/blocks/letter-compare-block";
import { FormsTableBlock } from "@/features/lesson-blocks/blocks/forms-table-block";
import { WordAnatomyBlock } from "@/features/lesson-blocks/blocks/word-anatomy-block";
import { JoiningDemoBlock } from "@/features/lesson-blocks/blocks/joining-demo-block";
import { GlyphTraceBlock } from "@/features/lesson-blocks/blocks/glyph-trace-block";
import { DiacriticSpotlightBlock } from "@/features/lesson-blocks/blocks/diacritic-spotlight-block";
import { NumberGridBlock } from "@/features/lesson-blocks/blocks/number-grid-block";
import { PhraseListBlock } from "@/features/lesson-blocks/blocks/phrase-list-block";
import { WordListBlock } from "@/features/lesson-blocks/blocks/word-list-block";
import { ExplainerBlock } from "@/features/lesson-blocks/blocks/explainer-block";

export const blockRegistry: BlockRegistry = {
  [BlockType.Intro]: IntroBlock,
  [BlockType.Tip]: TipBlock,
  [BlockType.LetterSpotlight]: LetterSpotlightBlock,
  [BlockType.LetterCompare]: LetterCompareBlock,
  [BlockType.FormsTable]: FormsTableBlock,
  [BlockType.WordAnatomy]: WordAnatomyBlock,
  [BlockType.JoiningDemo]: JoiningDemoBlock,
  [BlockType.GlyphTrace]: GlyphTraceBlock,
  [BlockType.DiacriticSpotlight]: DiacriticSpotlightBlock,
  [BlockType.NumberGrid]: NumberGridBlock,
  [BlockType.PhraseList]: PhraseListBlock,
  [BlockType.WordList]: WordListBlock,
  [BlockType.Explainer]: ExplainerBlock,
};
