import { useTranslation } from "next-i18next/pages";
import { Namespace, sectionNamespace } from "@/config/i18n";
import { SECTION_FAQ_IDS } from "@/lib/content/faq";
import { FaqAccordion } from "@/features/faq/faq-accordion";
import { RichParagraphs } from "@/features/faq/rich-paragraphs";

/** Short written guide and FAQ under a section's lessons (text: section-<id> → page.*). */
export function SectionGuide({ sectionId }: { sectionId: string }) {
  const { t } = useTranslation([sectionNamespace(sectionId), Namespace.Curriculum]);
  return (
    <div className="mt-14 flex flex-col gap-12">
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-balance">{t("page.guideTitle")}</h2>
        <RichParagraphs text={t("page.guide")} />
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">{t("curriculum:page.faqTitle")}</h2>
        <FaqAccordion
          items={SECTION_FAQ_IDS.map((id) => ({
            id,
            question: t(`page.faq.${id}.question`),
            answer: t(`page.faq.${id}.answer`),
          }))}
        />
      </section>
    </div>
  );
}
