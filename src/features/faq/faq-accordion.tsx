import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RichParagraphs } from "@/features/faq/rich-paragraphs";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Questions and answers. Answers use forceMount so closed answers stay in the server-rendered
 * HTML (crawlable). The shadcn wrapper puts our class on the inner div, so it is hidden through
 * its parent's data-state.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="max-w-3xl">
      {items.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger className="py-4 text-base">{question}</AccordionTrigger>
          <AccordionContent forceMount className="h-auto [[data-state=closed]>&]:hidden">
            <RichParagraphs text={answer} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
