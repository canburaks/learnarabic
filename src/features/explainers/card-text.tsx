import { Fragment } from "react";
import { MixedText } from "@/components/arabic/mixed-text";

/** Inline markup in explainer text: **bold**, *italic*, [[accent]] (no nesting). */
const MARKUP = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\*[^*\s][^*]*\*)/g;

/** Renders one line of explainer text with its markup; Arabic runs go through MixedText. */
export function CardText({ text }: { text: string }) {
  return (
    <>
      {text.split(MARKUP).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return (
            <strong key={i} className="font-semibold text-foreground">
              <MixedText text={part.slice(2, -2)} />
            </strong>
          );
        if (part.startsWith("[[") && part.endsWith("]]"))
          return (
            <span
              key={i}
              className="font-semibold text-primary underline decoration-primary/40 decoration-2 underline-offset-4"
            >
              <MixedText text={part.slice(2, -2)} />
            </span>
          );
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*"))
          return (
            <em key={i}>
              <MixedText text={part.slice(1, -1)} />
            </em>
          );
        return (
          <Fragment key={i}>
            <MixedText text={part} />
          </Fragment>
        );
      })}
    </>
  );
}
