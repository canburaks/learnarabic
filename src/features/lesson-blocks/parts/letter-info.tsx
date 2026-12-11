import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SpeakButton } from "@/components/arabic/speak-button";
import { useLetterText } from "@/features/lesson-blocks/text/use-content-text";
import { LetterSoundPanel } from "@/features/lesson-blocks/parts/letter-sound-panel";

interface LetterInfoProps {
  letter: Letter;
  /** Heading level element for the letter name. */
  headingAs?: "h1" | "h2" | "h3";
  className?: string;
}

const FIELDS = ["sound", "bridgeHint", "tip", "mnemonic"] as const;

/** Name, scholarly transliteration/IPA and every available localised hint. */
export function LetterInfo({ letter, headingAs: Heading = "h3", className }: LetterInfoProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  const text = useLetterText(letter);
  return (
    <div className={cn("flex min-w-0 flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <Heading className={cn("font-bold tracking-tight", Heading === "h1" ? "text-3xl sm:text-4xl" : "text-2xl")}>
          {text.displayName}
        </Heading>
        <SpeakButton text={letter.char} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{letter.translit}</Badge>
        {letter.ipa && <Badge variant="outline">/{letter.ipa}/</Badge>}
        {letter.isSunLetter && <Badge variant="outline">{t("spotlight.sunLetter")}</Badge>}
      </div>
      <dl className="flex flex-col gap-3">
        {FIELDS.map((field) =>
          text[field] ? (
            <div key={field} className="flex flex-col gap-0.5">
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {t(`spotlight.${field}`)}
              </dt>
              <dd className="text-base leading-relaxed">{text[field]}</dd>
            </div>
          ) : null,
        )}
      </dl>
      <LetterSoundPanel letter={letter} />
    </div>
  );
}
