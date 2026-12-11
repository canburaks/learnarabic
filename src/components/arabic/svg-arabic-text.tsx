import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import { ARABIC_LANG } from "@/config/i18n";

type SvgArabicTextProps = {
  /** The Arabic string — always from content JSON (letters, words), never typed in TSX. */
  text: string;
  /** Font size in SVG user units (diagram viewBox is 1000×560). */
  size?: number;
} & Omit<SVGProps<SVGTextElement>, "children" | "fontSize">;

/**
 * Arabic inside an SVG diagram: the SVG counterpart of <ArabicText>. Sets lang/direction,
 * the learner's Arabic font (`dg-ar`) and centres on (x, y) by default.
 */
export function SvgArabicText({ text, size = 120, className, textAnchor = "middle", ...rest }: SvgArabicTextProps) {
  return (
    <text
      lang={ARABIC_LANG}
      direction="rtl"
      fontSize={size}
      textAnchor={textAnchor}
      dy="0.35em"
      className={cn("dg-ar", className)}
      {...rest}
    >
      {text}
    </text>
  );
}
