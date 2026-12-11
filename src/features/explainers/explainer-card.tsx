import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ExplainerText } from "@/features/explainers/types";
import { CardText } from "@/features/explainers/card-text";

interface ExplainerCardProps extends ExplainerText {
  /** The diagram (rendered in the top panel). */
  diagram?: ReactNode;
  /** Deck position: shows "1." before the title. */
  number?: number;
  /** Small line above the title (e.g. "Key idea"). */
  eyebrow?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
}

/**
 * One idea per card: diagram panel → numbered title → italic kicker → body → "Like …" example.
 * Layout follows the card-content "field-notes" formula, styled with the site tokens.
 */
export function ExplainerCard({
  title,
  kicker,
  body,
  example,
  diagram,
  number,
  eyebrow,
  headingLevel = "h3",
  className,
}: ExplainerCardProps) {
  const Heading = headingLevel;
  return (
    <article
      className={cn("flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border bg-card shadow-xs", className)}
    >
      {diagram && <div className="border-b bg-muted/70 px-3 py-4 sm:px-6 sm:py-6">{diagram}</div>}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-7">
        {eyebrow && <span className="text-xs font-semibold tracking-wider text-primary uppercase">{eyebrow}</span>}
        <Heading className="text-xl font-bold tracking-tight text-balance sm:text-2xl">
          {number !== undefined && <span className="text-primary tabular-nums">{number}. </span>}
          {title}
        </Heading>
        {kicker && <p className="-mt-1 font-serif text-base text-muted-foreground italic sm:text-lg">{kicker}</p>}
        <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
          <CardText text={body} />
        </p>
        {example && (
          <p className="mt-auto border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <CardText text={example} />
          </p>
        )}
      </div>
    </article>
  );
}
