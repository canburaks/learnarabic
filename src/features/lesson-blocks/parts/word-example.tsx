import type { Letter, LetterPosition, WordEntry } from "@/types/content";
import { cn } from "@/lib/utils";
import { ShapedWord } from "@/components/arabic/shaped-word";
import { SpeakButton } from "@/components/arabic/speak-button";
import { FORM_SOFT_BG_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";
import { stripDiacritics } from "@/lib/arabic/unicode";
import { useWordText } from "@/features/lesson-blocks/text/use-content-text";
import { clusterMatchesLetter } from "@/features/lesson-blocks/parts/cluster-match";

interface WordExampleProps {
  word: WordEntry;
  /** Letter to highlight inside the word. */
  letter?: Letter;
  position?: LetterPosition;
  className?: string;
}

/** A vocabulary word with the target letter highlighted, plus meaning, reading and audio. */
export function WordExample({ word, letter, position, className }: WordExampleProps) {
  const { meaning, translit } = useWordText(word);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const shouldShowHarakat = useSettingsStore((s) => s.shouldShowHarakat);
  const text = shouldShowHarakat ? word.voweled : stripDiacritics(word.voweled);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-center gap-1">
        <ShapedWord
          text={text}
          size="lg"
          clusterClassName={(cluster) => {
            if (!letter) return undefined;
            return clusterMatchesLetter(cluster, letter)
              ? cn("rounded-lg px-0.5", FORM_SOFT_BG_CLASS[position ?? cluster[0].position])
              : "opacity-45";
          }}
        />
        <SpeakButton text={word.voweled} size="icon-sm" />
      </div>
      {meaning && <span className="text-sm font-medium">{meaning}</span>}
      {shouldShowTransliteration && translit && (
        <span className="text-muted-foreground text-xs italic">{translit}</span>
      )}
    </div>
  );
}
