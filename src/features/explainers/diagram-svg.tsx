import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The diagram canvas: 1000×560 viewBox, scales to the panel width. Decorative (text carries meaning). */
export function DiagramSvg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-auto w-full", className)}
    >
      {children}
    </svg>
  );
}
