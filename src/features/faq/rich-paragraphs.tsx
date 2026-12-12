import { CardText } from "@/features/explainers/card-text";
import { cn } from "@/lib/utils";

const PARAGRAPH_BREAK = "\n\n";

/** Locale text split into paragraphs at blank lines; supports **bold**, *italic* and inline Arabic. */
export function RichParagraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("space-y-3 text-base leading-relaxed text-muted-foreground", className)}>
      {text.split(PARAGRAPH_BREAK).map((paragraph, i) => (
        <p key={i}>
          <CardText text={paragraph} />
        </p>
      ))}
    </div>
  );
}
