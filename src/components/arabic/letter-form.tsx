import type { Letter, LetterPosition } from "@/types/content";
import { contextualForm } from "@/lib/arabic/shaping";
import { cn } from "@/lib/utils";
import { ArabicText, type ArabicSize } from "@/components/arabic/arabic-text";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";

interface LetterFormProps {
  letter: Letter;
  position: LetterPosition;
  size?: ArabicSize;
  /** Colour by position (respects the learner's colour-code setting). */
  isColored?: boolean;
  className?: string;
}

/** One letter drawn in a specific positional form (ZWJ shaping, real font). */
export function LetterForm({ letter, position, size = "xl", isColored = true, className }: LetterFormProps) {
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  return (
    <ArabicText
      text={contextualForm(letter.char, position)}
      size={size}
      className={cn(isColored && shouldColorForms && FORM_TEXT_CLASS[position], className)}
    />
  );
}
