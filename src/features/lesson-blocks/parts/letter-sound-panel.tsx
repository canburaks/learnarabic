import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { DotPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { useLetterText } from "@/features/lesson-blocks/text/use-content-text";

/**
 * Compact "sound" panel: how the sound is made, Turkish words that hide it, and the dots.
 * Articulation and hidden-in text are optional locale fields: rendered only when present.
 * (Never frames a hard letter as "sounds like" a Turkish letter; that is the content's job.)
 */
export function LetterSoundPanel({ letter }: { letter: Letter }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const text = useLetterText(letter);
  const hasDots = letter.dots.count > 0 && letter.dots.position !== DotPosition.None;
  const rows: { key: string; label: string; value: string }[] = [
    ...(text.articulation
      ? [{ key: "articulation", label: t("spotlight.articulation"), value: text.articulation }]
      : []),
    ...(text.hiddenIn ? [{ key: "hiddenIn", label: t("spotlight.hiddenIn"), value: text.hiddenIn }] : []),
    {
      key: "dots",
      label: t("spotlight.dots"),
      value: hasDots ? t(`compare.dots.${letter.dots.position}`, { count: letter.dots.count }) : t("compare.noDots"),
    },
  ];
  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-muted/40 p-4" aria-label={t("spotlight.soundPanel")}>
      <h4 className="text-sm font-semibold">{t("spotlight.soundPanel")}</h4>
      <dl className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.key} className="flex flex-col gap-0.5">
            <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{row.label}</dt>
            <dd className="text-base leading-relaxed">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
