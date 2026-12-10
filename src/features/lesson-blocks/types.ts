import type { ComponentType } from "react";
import type { BlockType, LessonBlock } from "@/types/content";

export type BlockOf<T extends BlockType> = Extract<LessonBlock, { type: T }>;

export interface BlockContext {
  sectionId: string;
  lessonId: string;
  /** i18n namespace holding this lesson's text (section-<id>). */
  namespace: string;
}

export interface BlockComponentProps<T extends BlockType> {
  block: BlockOf<T>;
  context: BlockContext;
}

export type NonActivityBlockType = Exclude<BlockType, "activity">;

export type BlockRegistry = {
  [K in NonActivityBlockType]: ComponentType<BlockComponentProps<K>>;
};
