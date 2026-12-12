import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { Namespace, asLocale } from "@/config/i18n";
import type { Section } from "@/types/content";
import { getSectionSummaries } from "@/lib/content/curriculum";
import { loadTranslations } from "@/lib/i18n/translations";
import { PageHead } from "@/components/layout/page-head";
import { HomeHero } from "@/features/home/home-hero";
import { HowItWorks } from "@/features/home/how-it-works";
import { HomeFaq } from "@/features/home/home-faq";
import { ExplainerDeck } from "@/features/home/explainer-deck";
import { SectionGrid } from "@/features/curriculum/section-grid";

interface HomePageProps {
  sections: Section[];
}

export default function HomePage({ sections }: HomePageProps) {
  const { t } = useTranslation(Namespace.Home);
  return (
    <>
      <PageHead title={t("meta.title")} description={t("meta.description")} />
      <HomeHero sections={sections} />
      <ExplainerDeck />
      <HowItWorks />
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-8 flex flex-col gap-2">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("sections.title")}</h2>
          <p className="text-muted-foreground">{t("sections.subtitle")}</p>
        </div>
        <SectionGrid sections={sections} />
      </section>
      <HomeFaq />
    </>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async ({ locale }) => ({
  props: {
    sections: getSectionSummaries(asLocale(locale)),
    ...(await loadTranslations(locale, [Namespace.Home, Namespace.Curriculum, Namespace.Letters])),
  },
});
