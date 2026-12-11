import { useTranslation } from "next-i18next/pages";
import type { StrokeKind } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { cn } from "@/lib/utils";

interface StrokeStepsProps {
  texts: string[];
  kinds: StrokeKind[];
  /** Active stroke, or -1 for none. */
  current: number;
  onSelect: (index: number) => void;
}

/** Numbered stroke list with generated "how to move the pen" text; click to replay one stroke. */
export function StrokeSteps({ texts, kinds, current, onSelect }: StrokeStepsProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  return (
    <ol className="flex flex-col gap-1.5">
      {texts.map((text, i) => (
        <li key={i}>
          <button
            type="button"
            onClick={() => onSelect(i)}
            aria-current={i === current ? "step" : undefined}
            className={cn(
              "flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-start text-sm transition-colors hover:bg-muted",
              i === current ? "border-primary bg-primary/5" : "border-transparent",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                i === current ? "bg-primary text-primary-foreground" : "bg-foreground/75 text-background",
              )}
            >
              {i + 1}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {t(`strokes.kind.${kinds[i]}`)}
              </span>
              <span className="leading-relaxed">{text}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}
