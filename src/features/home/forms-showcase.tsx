import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import showcase from "@/content/home/showcase.json";
import { Namespace } from "@/config/i18n";
import { Duration, Ease } from "@/config/motion";
import type { Letter, LetterPosition } from "@/types/content";
import { getAvailablePositions, requireLetter } from "@/lib/content/letters";
import { LetterForm } from "@/components/arabic/letter-form";
import { FORM_BG_CLASS } from "@/components/arabic/form-color";
import { cn } from "@/lib/utils";

const STEPS: Array<{ letter: Letter; position: LetterPosition }> = showcase.heroLetterIds.flatMap((id) => {
  const letter = requireLetter(id);
  return getAvailablePositions(letter).map((position) => ({ letter, position }));
});

/** Hero animation: letters cycle through their positional forms, colour-coded. */
export function FormsShowcase() {
  const { t } = useTranslation([Namespace.Common, Namespace.Letters]);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), showcase.cycleMs);
    return () => window.clearInterval(id);
  }, []);
  const { letter, position } = STEPS[step];
  const positions = getAvailablePositions(letter);

  return (
    <div className="relative flex aspect-square w-full max-w-md flex-col items-center justify-between overflow-hidden rounded-[2.5rem] border bg-card/70 p-8 shadow-2xl backdrop-blur">
      <div className="bg-pattern-mashrabiya absolute inset-0 opacity-70" />
      <div className="relative flex w-full items-center justify-between text-sm">
        <span className="font-semibold">{t(`letters:${letter.id}.name`)}</span>
        <span className="text-muted-foreground">{t(`positions.${position}`)}</span>
      </div>
      <div className="relative grid flex-1 place-items-center">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${letter.id}-${position}`}
            initial={{ opacity: 0, scale: 0.7, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.15, filter: "blur(8px)" }}
            transition={{ duration: Duration.slow, ease: Ease.emphasized }}
          >
            <LetterForm letter={letter} position={position} size="giant" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative flex gap-2" aria-hidden>
        {positions.map((p) => (
          <motion.span
            key={p}
            layout
            className={cn("h-1.5 rounded-full", FORM_BG_CLASS[p], p === position ? "w-8" : "w-1.5 opacity-40")}
          />
        ))}
      </div>
    </div>
  );
}
