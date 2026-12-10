import { motion } from "motion/react";
import type { Section } from "@/types/content";
import { Stagger } from "@/config/motion";
import { SectionCard } from "@/features/curriculum/section-card";

export function SectionGrid({ sections }: { sections: Section[] }) {
  return (
    <motion.div
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{ visible: { transition: { staggerChildren: Stagger.base } } }}
    >
      {sections.map((section, i) => (
        <motion.div key={section.id} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
          <SectionCard section={section} index={i} />
        </motion.div>
      ))}
    </motion.div>
  );
}
