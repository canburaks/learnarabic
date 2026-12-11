import { useState } from "react";
import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { NumberItem } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { cn } from "@/lib/utils";
import { getNumbers } from "@/lib/content/glossary";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { useNumberText } from "@/features/lesson-blocks/text/use-content-text";

export function NumberGridBlock({ block, context }: BlockComponentProps<"number-grid">) {
  const { title, body } = useBlockText(context, block.id);
  const numbers = getNumbers(block.params.numberIds);
  return (
    <BlockFrame title={title} body={body}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {numbers.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...Spring.gentle, delay: index * Stagger.tight }}
          >
            <NumberCard item={item} />
          </motion.li>
        ))}
      </ul>
    </BlockFrame>
  );
}

const FACE =
  "absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-2xl border p-3 [backface-visibility:hidden]";

/** Flip card: Eastern + Western digit on the front, number word on the back. */
function NumberCard({ item }: { item: NumberItem }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const { name, note } = useNumberText(item.id);
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isFlipped = isPinned || isHovered;

  return (
    <div
      className="relative h-40 [perspective:900px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsHovered(false)}
    >
      <motion.button
        type="button"
        aria-pressed={isFlipped}
        aria-label={t("numbers.flip", { value: item.value })}
        onClick={() => setIsPinned((v) => !v)}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={Spring.gentle}
        className="absolute inset-0 rounded-2xl outline-none [transform-style:preserve-3d] focus-visible:ring-4 focus-visible:ring-ring/50"
      >
        <span className={cn(FACE, "bg-card")}>
          <ArabicText text={item.digits} size="display" className="leading-none" />
          <span className="text-lg font-semibold text-muted-foreground tabular-nums">{item.value}</span>
        </span>
        <span className={cn(FACE, "[transform:rotateY(180deg)] border-primary/30 bg-primary/8")}>
          <ArabicText text={item.word} size="lg" respectHarakatSetting className="leading-tight" />
          {name && <span className="text-sm font-semibold">{name}</span>}
          {note && <span className="line-clamp-2 text-xs text-muted-foreground">{note}</span>}
        </span>
      </motion.button>
      <SpeakButton
        text={item.word}
        size="icon-sm"
        className={cn("absolute end-1 top-1 z-10", !isFlipped && "opacity-0 focus-visible:opacity-100")}
      />
    </div>
  );
}
