/**
 * Dev-only QA gallery: every explainer card (home deck + lesson blocks) for the current
 * locale, in course order. 404 in production builds. /dev/explainers, /en/dev/explainers.
 */
import type { GetStaticProps } from "next";
import { Namespace, asLocale, sectionNamespace } from "@/config/i18n";
import { BlockType, type Section } from "@/types/content";
import { getSections } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { ExplainerDeck } from "@/features/home/explainer-deck";
import { ExplainerBlock } from "@/features/lesson-blocks/blocks/explainer-block";

interface ExplainerGalleryProps {
  sections: Section[];
}

export default function ExplainerGallery({ sections }: ExplainerGalleryProps) {
  return (
    <main className="flex flex-col gap-10 pb-24">
      <ExplainerDeck />
      {sections.flatMap((section) =>
        section.lessons.flatMap((lesson) =>
          lesson.blocks.flatMap((block) =>
            block.type === BlockType.Explainer
              ? [
                  <section
                    key={`${section.id}/${lesson.id}/${block.id}`}
                    id={`${section.id}--${lesson.id}--${block.id}`}
                    className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-4"
                  >
                    <code className="text-xs text-muted-foreground">
                      {section.id}/{lesson.id}#{block.id} · {block.params.diagram}
                    </code>
                    <ExplainerBlock
                      block={block}
                      context={{ sectionId: section.id, lessonId: lesson.id, namespace: sectionNamespace(section.id) }}
                    />
                  </section>,
                ]
              : [],
          ),
        ),
      )}
    </main>
  );
}

export const getStaticProps: GetStaticProps<ExplainerGalleryProps> = async ({ locale }) => {
  if (process.env.NODE_ENV === "production") return { notFound: true };
  const sections = getSections(asLocale(locale));
  return {
    props: {
      sections,
      ...(await loadTranslations(locale, [
        Namespace.Home,
        Namespace.Lesson,
        ...sections.map((s) => sectionNamespace(s.id)),
      ])),
    },
  };
};
