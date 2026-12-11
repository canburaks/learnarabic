import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { getHomeExplainers } from "@/lib/content/explainers";
import { getDiagram } from "@/features/explainers/diagram-registry";
import { ExplainerCard } from "@/features/explainers/explainer-card";

/** Home: the script explained in a short numbered deck of explainer cards. */
export function ExplainerDeck() {
  const { t, i18n } = useTranslation(Namespace.Home);
  const read = (key: string) => (i18n.exists(key, { ns: Namespace.Home }) ? t(key) : undefined);
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("explainers.title")}</h2>
        <p className="text-muted-foreground">{t("explainers.subtitle")}</p>
      </div>
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {getHomeExplainers().map((card, i) => {
          const base = `explainers.cards.${card.id}`;
          const Diagram = getDiagram(card.diagram)?.Component;
          return (
            <li key={card.id} className="min-w-0">
              <ExplainerCard
                number={i + 1}
                title={t(`${base}.title`)}
                kicker={read(`${base}.kicker`)}
                body={t(`${base}.body`)}
                example={read(`${base}.example`)}
                diagram={Diagram && <Diagram label={(key) => read(`${base}.labels.${key}`) ?? ""} />}
              />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
