import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our custom theme scales, otherwise it treats
 * `text-arabic-xl` (a font size) and `text-form-initial` (a colour) as the
 * same group and drops one of them.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["arabic-sm", "arabic-base", "arabic-lg", "arabic-xl", "arabic-display", "arabic-hero", "arabic-giant"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "smooth" unless the user asked for reduced motion (JS scrolling ignores the CSS scroll-behavior rule). */
export const scrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
