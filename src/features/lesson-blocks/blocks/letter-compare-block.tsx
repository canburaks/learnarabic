import { getLetter } from "@/lib/content/letters";
import type { Letter } from "@/types/content";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { LetterCompareView } from "@/features/lesson-blocks/parts/letter-compare-view";

export function LetterCompareBlock({ block, context }: BlockComponentProps<"letter-compare">) {
  const { title, body } = useBlockText(context, block.id);
  const letters = block.params.letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  return (
    <BlockFrame title={title} body={body}>
      <LetterCompareView letters={letters} />
    </BlockFrame>
  );
}
