import { getWord } from "@/lib/content/words";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { JoiningDemoView } from "@/features/lesson-blocks/parts/joining-demo-view";

export function JoiningDemoBlock({ block, context }: BlockComponentProps<"joining-demo">) {
  const { title, body } = useBlockText(context, block.id);
  const word = getWord(block.params.wordId);
  return (
    <BlockFrame title={title} body={body}>
      {word && <JoiningDemoView key={word.id} word={word} />}
    </BlockFrame>
  );
}
