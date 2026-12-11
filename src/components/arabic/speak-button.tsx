import { Volume2Icon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { useAudio } from "@/hooks/use-audio";
import { cn } from "@/lib/utils";

interface SpeakButtonProps {
  text: string;
  size?: "icon-sm" | "icon" | "icon-lg";
  className?: string;
}

/** Plays Arabic audio (bundled clip, else speech). Renders nothing when neither exists. */
export function SpeakButton({ text, size = "icon", className }: SpeakButtonProps) {
  const { t } = useTranslation(Namespace.Common);
  const { canPlay, play } = useAudio();
  if (!canPlay(text)) return null;
  return (
    <Button
      type="button"
      variant="ghost"
      size={size}
      // Invisible ring widens the touch target to ≥ 44px without changing the layout.
      className={cn("relative after:absolute after:-inset-2 after:content-['']", className)}
      aria-label={t("actions.listen")}
      onClick={() => play(text)}
    >
      <Volume2Icon />
    </Button>
  );
}
