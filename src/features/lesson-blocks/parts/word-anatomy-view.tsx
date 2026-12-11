import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExpandIcon, ShrinkIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { WordEntry } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Duration, Spring } from "@/config/motion";
import { cn } from "@/lib/utils";
import { analyzeText, renderCluster, toRenderClusters } from "@/lib/arabic/shaping";
import { stripDiacritics } from "@/lib/arabic/unicode";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArabicText } from "@/components/arabic/arabic-text";
import { SpeakButton } from "@/components/arabic/speak-button";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";
import { clusterLetter, clusterPosition } from "@/features/lesson-blocks/parts/cluster-match";
import { PositionBadge } from "@/features/lesson-blocks/parts/position-badge";
import { useLetterName, useWordText } from "@/features/lesson-blocks/text/use-content-text";

const EXPLODED_GAP = "1.5rem";
const JOINED_GAP = "0rem";

/** A word split into its coloured letter forms; "explode" pulls the letters apart. */
export function WordAnatomyView({ word }: { word: WordEntry }) {
  const { t } = useTranslation([Namespace.Alphabet, Namespace.Common]);
  const nameOf = useLetterName();
  const { meaning, translit } = useWordText(word);
  const shouldShowHarakat = useSettingsStore((s) => s.shouldShowHarakat);
  const shouldShowTransliteration = useSettingsStore((s) => s.shouldShowTransliteration);
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const [isExploded, setIsExploded] = useState(false);

  const source = shouldShowHarakat ? word.voweled : stripDiacritics(word.voweled);
  const clusters = toRenderClusters(analyzeText(source));

  return (
    <div className="flex flex-col gap-4 rounded-3xl border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          {meaning && <span className="text-lg font-semibold">{meaning}</span>}
          {shouldShowTransliteration && translit && (
            <span className="text-sm text-muted-foreground italic">{translit}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <SpeakButton text={word.voweled} />
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={isExploded}
            onClick={() => setIsExploded((v) => !v)}
          >
            {isExploded ? <ShrinkIcon /> : <ExpandIcon />}
            {isExploded ? t("anatomy.join") : t("anatomy.explode")}
          </Button>
        </div>
      </div>

      <motion.div
        dir="rtl"
        className="flex flex-wrap items-start justify-center py-2"
        animate={{ columnGap: isExploded ? EXPLODED_GAP : JOINED_GAP, rowGap: EXPLODED_GAP }}
        transition={Spring.gentle}
      >
        {clusters.map((cluster) => {
          const first = cluster[0];
          if (!first.isLetter) return <span key={first.index} className="w-4" aria-hidden />;
          const letter = clusterLetter(cluster);
          const position = clusterPosition(cluster);
          const label = letter ? nameOf(letter) : first.base;
          return (
            <motion.div
              key={first.index}
              layout="position"
              transition={Spring.gentle}
              className="flex flex-col items-center"
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
                  >
                    <ArabicText
                      text={renderCluster(cluster)}
                      size="xl"
                      className={cn("block", shouldColorForms && FORM_TEXT_CLASS[position])}
                    />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  {t("anatomy.letterPosition", { name: label, position: t(`common:positions.${position}`) })}
                </TooltipContent>
              </Tooltip>
              <AnimatePresence initial={false}>
                {isExploded && (
                  <motion.div
                    dir="ltr"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: Duration.base }}
                    className="flex flex-col items-center gap-0.5 overflow-hidden"
                  >
                    <span className="text-xs font-semibold">{label}</span>
                    <PositionBadge position={position} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
