import type { SectionAccent } from "@/types/content";
import { SectionAccent as A } from "@/types/content";

/** Section accent → utility classes (docs/DESIGN.md → "Section accents"). */
export const ACCENT_CLASSES: Record<SectionAccent, { text: string; bg: string; softBg: string; border: string }> = {
  [A.Teal]: {
    text: "text-accent-teal",
    bg: "bg-accent-teal",
    softBg: "bg-accent-teal/10",
    border: "border-accent-teal/40",
  },
  [A.Sand]: {
    text: "text-accent-sand",
    bg: "bg-accent-sand",
    softBg: "bg-accent-sand/12",
    border: "border-accent-sand/40",
  },
  [A.Coral]: {
    text: "text-accent-coral",
    bg: "bg-accent-coral",
    softBg: "bg-accent-coral/10",
    border: "border-accent-coral/40",
  },
  [A.Indigo]: {
    text: "text-accent-indigo",
    bg: "bg-accent-indigo",
    softBg: "bg-accent-indigo/10",
    border: "border-accent-indigo/40",
  },
  [A.Olive]: {
    text: "text-accent-olive",
    bg: "bg-accent-olive",
    softBg: "bg-accent-olive/10",
    border: "border-accent-olive/40",
  },
  [A.Plum]: {
    text: "text-accent-plum",
    bg: "bg-accent-plum",
    softBg: "bg-accent-plum/10",
    border: "border-accent-plum/40",
  },
  [A.Sky]: { text: "text-accent-sky", bg: "bg-accent-sky", softBg: "bg-accent-sky/10", border: "border-accent-sky/40" },
  [A.Gold]: {
    text: "text-accent-gold",
    bg: "bg-accent-gold",
    softBg: "bg-accent-gold/12",
    border: "border-accent-gold/40",
  },
};
