import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Stagger } from "@/config/motion";
import { getDiagram } from "@/features/explainers/diagram-registry";
import { ExplainerCard } from "@/features/explainers/explainer-card";

const STEPS = [
  { key: "see", diagram: "home/how-learn" },
  { key: "compare", diagram: "home/how-recognise-write" },
  { key: "practice", diagram: "home/how-review" },
] as const;

export function HowItWorks() {
  const { t, i18n } = useTranslation(Namespace.Home);
  const read = (key: string) => (i18n.exists(key, { ns: Namespace.Home }) ? t(key) : "");
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{t("how.title")}</h2>
      <motion.ol
        className="grid gap-5 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: Stagger.loose } } }}
      >
        {STEPS.map(({ key, diagram }, i) => {
          const base = `how.steps.${key}`;
          const Diagram = getDiagram(diagram)?.Component;
          return (
            <motion.li
              key={key}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              className="min-w-0"
            >
              <ExplainerCard
                number={i + 1}
                title={t(`${base}.title`)}
                body={t(`${base}.body`)}
                diagram={Diagram && <Diagram label={(k) => read(`${base}.labels.${k}`)} />}
              />
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
}
