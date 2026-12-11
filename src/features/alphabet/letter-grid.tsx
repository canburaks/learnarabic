import { AnimatePresence } from "motion/react";
import type { Letter, LetterPosition } from "@/types/content";
import { LetterTile } from "@/features/alphabet/letter-tile";

interface LetterGridProps {
  letters: Letter[];
  view: LetterPosition;
  title?: string;
  hint?: string;
}

/** RTL grid of letter tiles (first letter at the right) with animated filtering. */
export function LetterGrid({ letters, view, title, hint }: LetterGridProps) {
  if (letters.length === 0) return null;
  return (
    <section className="flex flex-col gap-3">
      {title && (
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
        </div>
      )}
      <ul dir="rtl" className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        <AnimatePresence mode="popLayout" initial>
          {letters.map((letter) => (
            <LetterTile key={letter.id} letter={letter} view={view} />
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
