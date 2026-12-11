import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import type { Diacritic, Letter } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { TATWEEL } from "@/lib/arabic/unicode";
import { getDiacritic } from "@/lib/content/glossary";
import { getLetter } from "@/lib/content/letters";
import { Badge } from "@/components/ui/badge";
import { SpeakButton } from "@/components/arabic/speak-button";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { MarkedLetter } from "@/features/lesson-blocks/parts/marked-letter";
import { useDiacriticText, useLetterName } from "@/features/lesson-blocks/text/use-content-text";

export function DiacriticSpotlightBlock({ block, context }: BlockComponentProps<"diacritic-spotlight">) {
  const { title, body } = useBlockText(context, block.id);
  const diacritic = getDiacritic(block.params.diacriticId);
  const letters = block.params.letterIds.map(getLetter).filter((l): l is Letter => Boolean(l));
  return (
    <BlockFrame title={title} body={body}>
      {diacritic && <DiacriticSpotlight diacritic={diacritic} letters={letters} />}
    </BlockFrame>
  );
}

function DiacriticSpotlight({ diacritic, letters }: { diacritic: Diacritic; letters: Letter[] }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const nameOf = useLetterName();
  const text = useDiacriticText(diacritic.id);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 rounded-3xl border bg-card p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="bg-pattern-mashrabiya mx-auto flex min-h-36 min-w-36 items-center justify-center rounded-3xl bg-muted/40 px-4">
          <MarkedLetter base={TATWEEL} mark={diacritic.mark} size="display" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {text.name && <h3 className="text-2xl font-bold tracking-tight">{text.name}</h3>}
            {diacritic.sound && <Badge variant="secondary">{t("diacritic.sound", { sound: diacritic.sound })}</Badge>}
            <SpeakButton text={diacritic.sample} />
          </div>
          {text.description && <p className="text-base leading-relaxed">{text.description}</p>}
          {text.bridgeHint && <p className="text-sm text-muted-foreground">{text.bridgeHint}</p>}
        </div>
      </div>

      <h4 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {t("diacritic.onLetters")}
      </h4>
      <ul dir="rtl" className="grid grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] gap-3">
        {letters.map((letter, index) => (
          <motion.li
            key={letter.id}
            dir="ltr"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...Spring.gentle, delay: index * Stagger.base }}
            className="flex flex-col items-center gap-1 rounded-2xl border bg-card p-3"
          >
            <MarkedLetter base={letter.char} mark={diacritic.mark} />
            <span className="text-sm font-semibold">{nameOf(letter)}</span>
            <span className="text-xs text-muted-foreground italic">{`${letter.translit}${diacritic.sound}`}</span>
            <SpeakButton text={letter.char + diacritic.mark} size="icon-sm" />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
