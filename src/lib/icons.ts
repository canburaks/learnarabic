import type { LucideIcon } from "lucide-react";
import {
  AudioLinesIcon,
  BookOpenIcon,
  CircleHelpIcon,
  HashIcon,
  MessagesSquareIcon,
  PenLineIcon,
  ShapesIcon,
  SparklesIcon,
  SunMoonIcon,
} from "lucide-react";

/** Icon names usable from JSON content (curriculum.json → section.icon). */
const ICONS: Record<string, LucideIcon> = {
  "pen-line": PenLineIcon,
  shapes: ShapesIcon,
  sparkles: SparklesIcon,
  "audio-lines": AudioLinesIcon,
  "sun-moon": SunMoonIcon,
  hash: HashIcon,
  "book-open": BookOpenIcon,
  "messages-square": MessagesSquareIcon,
};

export const getIcon = (name: string): LucideIcon => ICONS[name] ?? CircleHelpIcon;
