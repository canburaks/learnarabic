import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { getHomeFaq } from "@/lib/content/faq";
import { FaqAccordion } from "@/features/faq/faq-accordion";

export function HomeFaq() {
  const { t } = useTranslation(Namespace.Home);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("faq.title")}</h2>
        <p className="text-muted-foreground">{t("faq.subtitle")}</p>
      </div>
      <FaqAccordion
        items={getHomeFaq().map((id) => ({
          id,
          question: t(`faq.items.${id}.question`),
          answer: t(`faq.items.${id}.answer`),
        }))}
      />
    </section>
  );
}
