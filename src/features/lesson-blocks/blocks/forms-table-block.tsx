import { getLetter } from "@/lib/content/letters";
import type { Letter } from "@/types/content";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { FormsTableView } from "@/features/lesson-blocks/parts/forms-table-view";

export function FormsTableBlock({ block, context }: BlockComponentProps<"forms-table">) {
  const { title, body } = useBlockText(context, block.id);
  const letters = block.params.letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  return (
    <BlockFrame title={title} body={body}>
      <FormsTableView letters={letters} />
    </BlockFrame>
  );
}
