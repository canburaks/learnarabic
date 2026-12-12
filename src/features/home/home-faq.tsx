import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { getHomeFaq } from "@/lib/content/faq";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CardText } from "@/features/explainers/card-text";

const PARAGRAPH_BREAK = "\n\n";

/**
 * Home FAQ. Answers use forceMount so closed answers stay in the server-rendered
 * HTML (crawlable); the shadcn wrapper puts our class on the inner div, so it is hidden through its parent's data-state.
 */
export function HomeFaq() {
  const { t } = useTranslation(Namespace.Home);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("faq.title")}</h2>
        <p className="text-muted-foreground">{t("faq.subtitle")}</p>
      </div>
      <Accordion type="single" collapsible className="max-w-3xl">
        {getHomeFaq().map((id) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger className="py-4 text-base">{t(`faq.items.${id}.question`)}</AccordionTrigger>
            <AccordionContent forceMount className="h-auto [[data-state=closed]>&]:hidden">
              <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
                {t(`faq.items.${id}.answer`)
                  .split(PARAGRAPH_BREAK)
                  .map((paragraph, i) => (
                    <p key={i}>
                      <CardText text={paragraph} />
                    </p>
                  ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
