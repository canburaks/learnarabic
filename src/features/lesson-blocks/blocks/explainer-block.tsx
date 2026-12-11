import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import type { BlockComponentProps } from "@/features/lesson-blocks/types";
import { getDiagram } from "@/features/explainers/diagram-registry";
import { ExplainerCard } from "@/features/explainers/explainer-card";

/** Explainer card in a lesson: text from lessons.<lesson>.blocks.<id>.{title,kicker,body,example,labels}. */
export function ExplainerBlock({ block, context }: BlockComponentProps<"explainer">) {
  const { t, i18n } = useTranslation([context.namespace, Namespace.Lesson]);
  const base = `lessons.${context.lessonId}.blocks.${block.id}`;
  const read = (field: string) => {
    const key = `${base}.${field}`;
    return i18n.exists(key, { ns: context.namespace }) ? t(key, { ns: context.namespace }) : undefined;
  };
  const diagram = getDiagram(block.params.diagram);
  const Diagram = diagram?.Component;
  return (
    <ExplainerCard
      headingLevel="h2"
      eyebrow={t("explainer.eyebrow", { ns: Namespace.Lesson })}
      title={read("title") ?? ""}
      kicker={read("kicker")}
      body={read("body") ?? ""}
      example={read("example")}
      diagram={Diagram && <Diagram label={(key) => read(`labels.${key}`) ?? ""} />}
    />
  );
}
