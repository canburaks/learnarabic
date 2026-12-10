import type { ComponentType } from "react";
import type { LessonBlock } from "@/types/content";
import { BlockType } from "@/types/content";
import { blockRegistry } from "@/features/lesson-blocks/registry";
import type { BlockContext, BlockComponentProps, NonActivityBlockType } from "@/features/lesson-blocks/types";
import { activityRegistry } from "@/features/activities/registry";
import type { ActivityComponentProps } from "@/features/activities/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import type { ActivityResult } from "@/stores/progress-store";

interface Props {
  block: LessonBlock;
  context: BlockContext;
  onActivityComplete: (blockId: string, result: ActivityResult) => void;
}

/** Dispatches a lesson block to its registered component. */
export function LessonBlockRenderer({ block, context, onActivityComplete }: Props) {
  const { title, body } = useBlockText(context, block.id);

  if (block.type === BlockType.Activity) {
    const { activity, params } = block.params;
    const Activity = activityRegistry[activity] as ComponentType<ActivityComponentProps<typeof activity>>;
    return (
      <BlockFrame title={title} body={body}>
        <Activity
          params={params}
          activityKey={`${context.sectionId}/${context.lessonId}/${block.id}`}
          onComplete={(result) => onActivityComplete(block.id, result)}
        />
      </BlockFrame>
    );
  }

  const Component = blockRegistry[block.type as NonActivityBlockType] as ComponentType<
    BlockComponentProps<NonActivityBlockType>
  >;
  return <Component block={block as BlockComponentProps<NonActivityBlockType>["block"]} context={context} />;
}
