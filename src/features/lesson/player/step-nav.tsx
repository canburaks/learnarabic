import { ArrowLeftIcon, ArrowRightIcon, SkipForwardIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Button } from "@/components/ui/button";

interface StepNavProps {
  canGoBack: boolean;
  /** False on the recap step (its own buttons lead on). */
  hasNext: boolean;
  /** Current step is an unfinished activity → "Skip for now" instead of "Continue". */
  isSkippable: boolean;
  isLastBeforeRecap: boolean;
  onBack: () => void;
  onNext: () => void;
}

/** Back / Continue bar under the current step (sticky on small screens). */
export function StepNav({ canGoBack, hasNext, isSkippable, isLastBeforeRecap, onBack, onNext }: StepNavProps) {
  const { t } = useTranslation(Namespace.Lesson);
  const nextLabel = isSkippable ? t("player.skip") : t(isLastBeforeRecap ? "player.toRecap" : "player.continue");
  return (
    <div className="sticky bottom-0 z-10 -mx-4 flex items-center gap-3 border-t bg-background/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur supports-backdrop-filter:bg-background/70 sm:static sm:mx-0 sm:border-t-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
      <Button variant="ghost" className="h-11 sm:h-8" onClick={onBack} disabled={!canGoBack}>
        <ArrowLeftIcon />
        {t("player.back")}
      </Button>
      {hasNext && (
        <Button
          className="ml-auto h-11 px-4 sm:h-9 sm:px-2.5"
          variant={isSkippable ? "outline" : "default"}
          size="lg"
          onClick={onNext}
        >
          {nextLabel}
          {isSkippable ? <SkipForwardIcon /> : <ArrowRightIcon />}
        </Button>
      )}
    </div>
  );
}
