import { Volume2Icon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Namespace } from "@/config/i18n";
import { useSpeech } from "@/hooks/use-speech";

interface SpeakButtonProps {
  text: string;
  size?: "icon-sm" | "icon" | "icon-lg";
  className?: string;
}

/** Plays Arabic audio. Renders nothing when no Arabic voice is available. */
export function SpeakButton({ text, size = "icon", className }: SpeakButtonProps) {
  const { t } = useTranslation(Namespace.Common);
  const { canSpeak, speak } = useSpeech();
  if (!canSpeak) return null;
  return (
    <Button
      type="button"
      variant="ghost"
      size={size}
      className={className}
      aria-label={t("actions.listen")}
      onClick={() => speak(text)}
    >
      <Volume2Icon />
    </Button>
  );
}
