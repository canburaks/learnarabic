import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Container for the elaborated-feedback content shown inside the shell's feedback bar. */
export function ExplainNote({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("text-muted-foreground flex flex-col gap-2 text-sm", className)}>{children}</div>;
}

/** One plain explanatory sentence. */
export function ExplainLine({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("leading-relaxed", className)}>{children}</p>;
}
