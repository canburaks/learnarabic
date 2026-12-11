import { motion } from "motion/react";
import { CornerDownLeftIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Phrase } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Spring, Stagger } from "@/config/motion";
import { ACCENT_CLASSES } from "@/lib/accents";
import { SectionAccent } from "@/types/content";
import { Register } from "@/types/content";
import { cn } from "@/lib/utils";
import { getReplyId, getPhrase, getPhrases } from "@/lib/content/glossary";
import { Badge } from "@/components/ui/badge";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { useSettingsStore } from "@/stores/settings-store";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { useBlockText } from "@/features/lesson-blocks/use-block-text";
import { BlockFrame } from "@/features/lesson-blocks/block-frame";
import { usePhraseText } from "@/features/lesson-blocks/text/use-content-text";
import { useAudience } from "@/hooks/use-audience";

const REGISTER_ACCENT: Record<Register, SectionAccent> = {
  [Register.Msa]: SectionAccent.Indigo,
  [Register.Gulf]: SectionAccent.Teal,
  [Register.Both]: SectionAccent.Sand,
};

export function PhraseListBlock({ block, context }: BlockComponentProps<"phrase-list">) {
  const { title, body } = useBlockText(context, block.id);
  const phrases = getPhrases(block.params.phraseIds);
  return (
    <BlockFrame title={title} body={body}>
      <ul className="flex flex-col gap-3">
        {phrases.map((phrase, index) => (
          <motion.li
            key={phrase.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...Spring.gentle, delay: (index % 5) * Stagger.base }}
          >
            <PhraseCard phrase={phrase} />
          </motion.li>
        ))}
      </ul>
    </BlockFrame>
  );
}

function PhraseCard({ phrase, isReply = false }: { phrase: Phrase; isReply?: boolean }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const { meaning, translit, usage } = usePhraseText(phrase.id);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const audience = useAudience();
  const replyId = isReply ? undefined : getReplyId(phrase, audience);
  const reply = replyId ? getPhrase(replyId) : undefined;
  const accent = ACCENT_CLASSES[REGISTER_ACCENT[phrase.register]];

  return (
    <article className={cn("flex flex-col gap-3 rounded-2xl border p-4", isReply ? "bg-muted/40" : "bg-card")}>
      <div className="flex items-start justify-between gap-3">
        <ArabicText text={phrase.voweled} size="lg" respectHarakatSetting className="text-start" />
        <div className="flex shrink-0 items-center gap-1">
          <Badge variant="outline" className={cn(accent.border, accent.softBg)}>
            <span className={cn("size-1.5 rounded-full", accent.bg)} />
            {t(`phrases.register.${phrase.register}`)}
          </Badge>
          <SpeakButton text={phrase.voweled} size="icon-sm" />
        </div>
      </div>
      {meaning && <p className="font-semibold">{meaning}</p>}
      {shouldShowTransliteration && translit && <p className="text-sm text-muted-foreground italic">{translit}</p>}
      {usage && <p className="text-sm text-muted-foreground">{usage}</p>}
      {reply && (
        <div className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            <CornerDownLeftIcon className="size-3.5" />
            {t("phrases.reply")}
          </span>
          <PhraseCard phrase={reply} isReply />
        </div>
      )}
    </article>
  );
}
