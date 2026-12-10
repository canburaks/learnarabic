import { getWords } from "@/lib/content/words";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { WordAnatomyView } from "@/features/lesson-blocks/parts/word-anatomy-view";

export function WordAnatomyBlock({ block, context }: BlockComponentProps<"word-anatomy">) {
  const { title, body } = useBlockText(context, block.id);
  return (
    <BlockFrame title={title} body={body}>
      <div className="flex flex-col gap-4">
        {getWords(block.params.wordIds).map((word) => (
          <WordAnatomyView key={word.id} word={word} />
        ))}
      </div>
    </BlockFrame>
  );
}
