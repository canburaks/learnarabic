import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";

export function IntroBlock({ block, context }: BlockComponentProps<"intro">) {
  const { title, body } = useBlockText(context, block.id);
  return <BlockFrame title={title} body={body} />;
}
