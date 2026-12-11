import { motion } from "motion/react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { Stagger } from "@/config/motion";

const STEP_KEYS = ["see", "compare", "practice"] as const;

export function HowItWorks() {
  const { t } = useTranslation(Namespace.Home);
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
        {STEP_KEYS.map((key, i) => (
          <motion.li
            key={key}
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-col gap-3 rounded-3xl border bg-card p-6"
          >
            <span className="text-sm font-bold text-primary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-semibold">{t(`how.steps.${key}.title`)}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{t(`how.steps.${key}.body`)}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
