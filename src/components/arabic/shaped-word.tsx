import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ARABIC_LANG } from "@/config/i18n";
import { type ShapedLetter, analyzeText, renderCluster, toRenderClusters } from "@/lib/arabic/shaping";
import { stripDiacritics } from "@/lib/arabic/unicode";
import { ArabicSize } from "@/components/arabic/arabic-text";
import { FORM_TEXT_CLASS } from "@/components/arabic/form-color";
import { useSettingsStore } from "@/stores/settings-store";

export interface ShapedWordProps {
  text: string;
  size?: keyof typeof ArabicSize;
  /** Colour each letter by its positional form (respects the learner setting). */
  isColored?: boolean;
  /** Extra classes per cluster (e.g. highlight a target letter). */
  clusterClassName?: (cluster: ShapedLetter[]) => string | undefined;
  /** Makes clusters clickable (buttons). */
  onClusterClick?: (cluster: ShapedLetter[]) => void;
  /** Wrap each rendered cluster (e.g. in a Tooltip). */
  wrapCluster?: (cluster: ShapedLetter[], node: ReactNode) => ReactNode;
  respectHarakatSetting?: boolean;
  className?: string;
}

/**
 * Renders a word letter-by-letter while keeping correct joining: every cluster is
 * drawn in its contextual form with zero-width joiners, so separate spans still
 * look like one connected word. Lam + alif stay one cluster (لا ligature).
 */
export function ShapedWord({
  text,
  size = "xl",
  isColored = true,
  clusterClassName,
  onClusterClick,
  wrapCluster,
  respectHarakatSetting = false,
  className,
}: ShapedWordProps) {
  const shouldColorForms = useSettingsStore((s) => s.shouldColorForms);
  const shouldShowHarakat = useSettingsStore((s) => s.shouldShowHarakat);
  const source = respectHarakatSetting && !shouldShowHarakat ? stripDiacritics(text) : text;
  const clusters = toRenderClusters(analyzeText(source));
  const words = groupIntoWords(clusters);

  const renderOne = (cluster: ShapedLetter[]) => {
    const first = cluster[0];
    const key = first.index;
    const content = renderCluster(cluster);
    const classes = cn(
      isColored && shouldColorForms && first.isLetter && FORM_TEXT_CLASS[first.position],
      !first.isLetter && "whitespace-pre",
      clusterClassName?.(cluster),
    );
    const node =
      onClusterClick && first.isLetter ? (
        <button
          key={key}
          type="button"
          onClick={() => onClusterClick(cluster)}
          className={cn(
            "cursor-pointer rounded-md outline-none focus-visible:ring-4 focus-visible:ring-ring/50",
            classes,
          )}
        >
          {content}
        </button>
      ) : (
        <span key={key} className={classes}>
          {content}
        </span>
      );
    return wrapCluster && first.isLetter ? <span key={key}>{wrapCluster(cluster, node)}</span> : node;
  };

  // Lines may break only between words — never inside a connected word.
  return (
    <span
      lang={ARABIC_LANG}
      dir="rtl"
      className={cn("inline-flex flex-wrap items-baseline font-arabic", ArabicSize[size], className)}
    >
      {words.map((word) => (
        <span key={word[0][0].index} className="inline-flex flex-nowrap items-baseline">
          {word.map(renderOne)}
        </span>
      ))}
    </span>
  );
}

/** Splits clusters into words; separator clusters (spaces, punctuation) end a word. */
const groupIntoWords = (clusters: ShapedLetter[][]): ShapedLetter[][][] => {
  const words: ShapedLetter[][][] = [];
  let current: ShapedLetter[][] = [];
  for (const cluster of clusters) {
    current.push(cluster);
    if (!cluster[0].isLetter) {
      words.push(current);
      current = [];
    }
  }
  if (current.length > 0) words.push(current);
  return words;
};
