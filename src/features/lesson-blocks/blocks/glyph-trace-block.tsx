import { getLetter } from "@/lib/content/letters";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { GlyphTraceView } from "@/features/lesson-blocks/parts/glyph-trace-view";

export function GlyphTraceBlock({ block, context }: BlockComponentProps<"glyph-trace">) {
  const { title, body } = useBlockText(context, block.id);
  const letter = getLetter(block.params.letterId);
  return (
    <BlockFrame title={title} body={body}>
      {letter && <GlyphTraceView letter={letter} positions={block.params.positions} />}
    </BlockFrame>
  );
}
