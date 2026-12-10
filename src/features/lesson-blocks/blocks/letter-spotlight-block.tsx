import { useState } from "react";
import { LetterPosition } from "@/types/content";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { requireLetter } from "@/lib/content/letters";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { LetterGlyphPanel } from "@/features/lesson-blocks/parts/letter-glyph-panel";
import { LetterInfo } from "@/features/lesson-blocks/parts/letter-info";
import { LetterFormCards } from "@/features/lesson-blocks/parts/letter-form-cards";

export function LetterSpotlightBlock({ block, context }: BlockComponentProps<"letter-spotlight">) {
  const { title, body } = useBlockText(context, block.id);
  const letter = requireLetter(block.params.letterId);
  const [position, setPosition] = useState<LetterPosition>(LetterPosition.Isolated);
  return (
    <BlockFrame title={title} body={body}>
      <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start">
        <LetterGlyphPanel letter={letter} position={position} className="mx-auto" />
        <LetterInfo letter={letter} />
      </div>
      <LetterFormCards letter={letter} selected={position} onSelect={setPosition} />
    </BlockFrame>
  );
}
