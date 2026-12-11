import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PauseIcon, PlayIcon, RotateCcwIcon, SkipForwardIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { LetterPosition, WordEntry } from "@/types/content";
import { LetterPosition as Pos } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Duration, Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { type ShapedLetter, analyzeText, toRenderClusters } from "@/lib/arabic/shaping";
import { ZWJ, stripDiacritics } from "@/lib/arabic/unicode";
import { Button } from "@/components/ui/button";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";
import { clusterLetter } from "@/features/lesson-blocks/parts/cluster-match";
import { useLetterName, useWordText } from "@/features/lesson-blocks/text/use-content-text";

const SPACED_GAP = "1.75rem";
const TOUCHING_GAP = "0rem";
const AUTOPLAY_INTERVAL_MS = 1100;

const positionOf = (joinsPrev: boolean, joinsNext: boolean): LetterPosition => {
  if (joinsPrev && joinsNext) return Pos.Medial;
  if (joinsPrev) return Pos.Final;
  if (joinsNext) return Pos.Initial;
  return Pos.Isolated;
};

interface Shown {
  text: string;
  position: LetterPosition;
}

/** What cluster `index` looks like when only the first `joined` clusters are connected. */
const shownAt = (clusters: ShapedLetter[][], index: number, joined: number): Shown => {
  const cluster = clusters[index];
  const first = cluster[0];
  const last = cluster[cluster.length - 1];
  const isJoined = index < joined;
  const joinsPrev = isJoined && first.joinsPrev;
  const joinsNext = isJoined && last.joinsNext && index + 1 < joined;
  const inner = cluster.map((u) => u.text).join("");
  return { text: (joinsPrev ? ZWJ : "") + inner + (joinsNext ? ZWJ : ""), position: positionOf(joinsPrev, joinsNext) };
};

/** Letters start isolated and spread out, then connect one by one into the finished word. */
export function JoiningDemoView({ word }: { word: WordEntry }) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const nameOf = useLetterName();
  const { meaning, translit } = useWordText(word);
  const shouldShowHarakat = useSettingsStore((s) => s.shouldShowHarakat);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);

  const source = shouldShowHarakat ? word.voweled : stripDiacritics(word.voweled);
  const clusters = toRenderClusters(analyzeText(source)).filter((c) => c[0].isLetter);
  const total = clusters.length;
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const isDone = step >= total;

  const isRunning = isPlaying && !isDone;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isRunning, step]);

  const togglePlay = () => {
    if (isRunning) return setIsPlaying(false);
    if (isDone) setStep(0);
    setIsPlaying(true);
  };

  const reset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  const current = step > 0 ? clusters[step - 1] : null;
  const caption = (() => {
    if (!current) return t("joining.start");
    const letter = clusterLetter(current);
    const name = letter ? nameOf(letter) : current[0].base;
    const shown = shownAt(clusters, step - 1, step);
    const position = t(`common:positions.${shown.position}`);
    if (current[0].joinsPrev) return t("joining.connects", { name, position });
    if (current[current.length - 1].joinsNext) return t("joining.starts", { name, position });
    return t("joining.stays", { name });
  })();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          {meaning && <span className="text-lg font-semibold">{meaning}</span>}
          {shouldShowTransliteration && translit && (
            <span className="text-sm text-muted-foreground italic">{translit}</span>
          )}
        </div>
        <SpeakButton text={word.voweled} />
      </div>

      <div dir="rtl" className="flex min-h-36 flex-wrap items-center justify-center overflow-hidden py-4">
        {clusters.map((cluster, index) => {
          const shown = shownAt(clusters, index, step);
          const isLast = index === total - 1;
          const isTouching = index + 1 < step;
          return (
            <motion.span
              key={cluster[0].index}
              layout="position"
              transition={Spring.gentle}
              style={{ marginInlineEnd: isLast ? TOUCHING_GAP : isTouching ? TOUCHING_GAP : SPACED_GAP }}
              className="inline-flex"
            >
              <motion.span
                key={shown.text}
                initial={{ opacity: 0, scale: 0.8, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ ...Spring.snappy, duration: Duration.base }}
              >
                <ArabicText
                  text={shown.text}
                  size="display"
                  className={cn("block leading-normal", shouldColorForms && FORM_TEXT_CLASS[shown.position])}
                />
              </motion.span>
            </motion.span>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="min-h-12 rounded-2xl bg-muted/60 px-4 py-3 text-center text-sm font-medium text-balance"
      >
        {isDone ? t("joining.done") : caption}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button type="button" onClick={togglePlay}>
          {isRunning ? <PauseIcon /> : <PlayIcon />}
          {isRunning ? t("joining.pause") : t("joining.play")}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStep((s) => Math.min(s + 1, total))}
          disabled={isDone}
        >
          <SkipForwardIcon />
          {t("joining.step")}
        </Button>
        <Button type="button" variant="ghost" onClick={reset} disabled={step === 0}>
          <RotateCcwIcon />
          {t("joining.reset")}
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums">
          {t("joining.counter", { current: step, total })}
        </span>
      </div>
    </div>
  );
}
