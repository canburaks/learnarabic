import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MixedText } from "@/components/arabic/mixed-text";

/** Shared spacing + optional heading/body for every lesson block. */
export function BlockFrame({
  title,
  body,
  children,
  className,
}: {
  title?: string;
  body?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-4", className)}>
      {title && <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>}
      {body && <RichParagraphs text={body} />}
      {children}
    </section>
  );
}

/** Splits localized text on blank lines into paragraphs. */
export function RichParagraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("text-muted-foreground flex flex-col gap-3 text-base leading-relaxed sm:text-lg", className)}>
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i}>
          <MixedText text={p} />
        </p>
      ))}
    </div>
  );
}
