import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { WordEntry } from "@/types/content";
import { WordTag } from "@/types/content";
import type { Locale } from "@/config/i18n";
import { useAudience } from "@/hooks/use-audience";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { cn } from "@/lib/utils";
import { getWords } from "@/lib/content/words";
import { Badge } from "@/components/ui/badge";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { useSettingsStore } from "@/stores/settings-store";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { useWordText } from "@/features/lesson-blocks/text/use-content-text";

export function WordListBlock({ block, context }: BlockComponentProps<"word-list">) {
  const { title, body } = useBlockText(context, block.id);
  const words = getWords(block.params.wordIds);
  return (
    <BlockFrame title={title} body={body}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {words.map((word, index) => (
          <motion.li
            key={word.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...Spring.gentle, delay: (index % 6) * Stagger.base }}
          >
            <WordCard word={word} />
          </motion.li>
        ))}
      </ul>
    </BlockFrame>
  );
}

/** The cognate tag that matters to each audience; the other language's tag is hidden. */
const COGNATE_TAG: Record<Locale, WordTag> = { tr: WordTag.TurkishCognate, en: WordTag.EnglishCognate };
const FOREIGN_COGNATE: Record<Locale, WordTag> = { tr: WordTag.EnglishCognate, en: WordTag.TurkishCognate };

function WordCard({ word }: { word: WordEntry }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const audience = useAudience();
  const tags = word.tags.filter((tag) => tag !== FOREIGN_COGNATE[audience]);
  const { meaning, translit, note } = useWordText(word);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  return (
    <article className="flex h-full flex-col gap-2 rounded-2xl border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <ArabicText text={word.voweled} size="lg" respectHarakatSetting />
        <SpeakButton text={word.voweled} size="icon-sm" />
      </div>
      {meaning && <p className="font-semibold">{meaning}</p>}
      {shouldShowTransliteration && translit && <p className="text-sm text-muted-foreground italic">{translit}</p>}
      {note && <p className="text-sm text-muted-foreground">{note}</p>}
      {tags.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline" className={cn(tag === COGNATE_TAG[audience] && "border-gold/60 bg-gold/15")}>
                {t(`words.tags.${tag}`)}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
