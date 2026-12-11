import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PromptCardProps {
  children: ReactNode;
  /** Short question caption shown above the prompt (kept in flow so tall glyphs never overlap it). */
  label?: ReactNode;
  className?: string;
}

/** The soft rounded surface that holds the question prompt in every activity. */
export function PromptCard({ children, label, className }: PromptCardProps) {
  return (
    <div
      className={cn(
        "flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-3xl bg-muted/40 p-6",
        className,
      )}
    >
      {label && (
        <p className="text-center text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      )}
      {children}
    </div>
  );
}
