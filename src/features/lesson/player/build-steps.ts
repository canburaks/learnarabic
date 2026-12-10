import { BlockType, type LessonBlock } from "@/types/content";

export const StepKind = {
  /** Explanation blocks (a tip rides along with the block before it). */
  Learn: "learn",
  /** One activity. */
  Practice: "practice",
  /** Closing step: recap, result, next lesson. */
  Recap: "recap",
} as const;
export type StepKind = (typeof StepKind)[keyof typeof StepKind];

export interface LessonStep {
  /** Stable id (first block id, or "recap"). */
  id: string;
  kind: StepKind;
  blocks: LessonBlock[];
}

export const RECAP_STEP_ID = "recap";

const isOnlyTips = (blocks: LessonBlock[]): boolean => blocks.every((b) => b.type === BlockType.Tip);

/**
 * Groups a lesson's blocks into player steps (see CURRICULUM.md §3):
 * one block per step, a tip joins the explanation step before it,
 * every activity is its own step, and a recap step closes the lesson.
 */
export const buildLessonSteps = (blocks: LessonBlock[]): LessonStep[] => {
  const steps: LessonStep[] = [];
  for (const block of blocks) {
    const last = steps.at(-1);
    if (block.type === BlockType.Activity) {
      steps.push({ id: block.id, kind: StepKind.Practice, blocks: [block] });
    } else if (block.type === BlockType.Tip && last?.kind === StepKind.Learn) {
      last.blocks.push(block);
    } else if (last?.kind === StepKind.Learn && isOnlyTips(last.blocks)) {
      // A tip that opened a step (e.g. right after an activity) leads into the next block.
      last.blocks.push(block);
    } else {
      steps.push({ id: block.id, kind: StepKind.Learn, blocks: [block] });
    }
  }
  steps.push({ id: RECAP_STEP_ID, kind: StepKind.Recap, blocks: [] });
  return steps;
};
