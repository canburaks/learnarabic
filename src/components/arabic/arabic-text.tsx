import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";
import { ARABIC_LANG } from "@/config/i18n";
import { stripDiacritics } from "@/lib/arabic/unicode";
import { useSettingsStore } from "@/stores/settings-store";

export const ArabicSize = {
  sm: "text-arabic-sm",
  base: "text-arabic-base",
  lg: "text-arabic-lg",
  xl: "text-arabic-xl",
  display: "text-arabic-display",
  hero: "text-arabic-hero",
  giant: "text-arabic-giant",
} as const;
export type ArabicSize = keyof typeof ArabicSize;

type ArabicTextProps<T extends ElementType> = {
  as?: T;
  /** The Arabic string (may contain harakat). */
  text: string;
  size?: ArabicSize;
  /** When true, harakat are hidden if the learner turned them off in settings. */
  respectHarakatSetting?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "children">;

/**
 * The ONLY way to render Arabic text. Always sets lang="ar" dir="rtl" so the
 * bidi algorithm and font selection are correct inside Turkish/English UI.
 */
export function ArabicText<T extends ElementType = "span">({
  as,
  text,
  size = "base",
  respectHarakatSetting = false,
  className,
  ...rest
}: ArabicTextProps<T>) {
  const Component = (as ?? "span") as ElementType;
  const shouldShowHarakat = useSettingsStore((s) => s.shouldShowHarakat);
  const shown = respectHarakatSetting && !shouldShowHarakat ? stripDiacritics(text) : text;
  return (
    <Component
      lang={ARABIC_LANG}
      dir="rtl"
      className={cn("font-arabic", ArabicSize[size], className)}
      {...rest}
    >
      {shown}
    </Component>
  );
}
