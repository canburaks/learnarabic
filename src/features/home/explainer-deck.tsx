import { useRef, useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Namespace } from "@/config/i18n";
import { cn, scrollBehavior } from "@/lib/utils";
import { getHomeExplainers } from "@/lib/content/explainers";
import { getDiagram } from "@/features/explainers/diagram-registry";
import { ExplainerCard } from "@/features/explainers/explainer-card";

/**
 * Home: the script explained in a short numbered deck of explainer cards.
 * Phones get a swipeable row (scroll-snap, next card peeking, position dots);
 * from `md` up it is a grid.
 */
export function ExplainerDeck() {
  const { t, i18n } = useTranslation(Namespace.Home);
  const read = (key: string) => (i18n.exists(key, { ns: Namespace.Home }) ? t(key) : undefined);
  const cards = getHomeExplainers();
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const list = listRef.current;
    const first = list?.firstElementChild as HTMLElement | null;
    if (!list || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(list).columnGap || "0");
    setActive(Math.min(cards.length - 1, Math.max(0, Math.round(list.scrollLeft / step))));
  };
  const scrollToCard = (index: number) =>
    (listRef.current?.children[index] as HTMLElement | undefined)?.scrollIntoView({
      behavior: scrollBehavior(),
      block: "nearest",
      inline: "start",
    });

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("explainers.title")}</h2>
        <p className="text-muted-foreground">{t("explainers.subtitle")}</p>
      </div>
      <ol
        ref={listRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-label={t("explainers.title")}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-4 pb-2 outline-none focus-visible:ring-4 focus-visible:ring-ring/40 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card, i) => {
          const base = `explainers.cards.${card.id}`;
          const Diagram = getDiagram(card.diagram)?.Component;
          return (
            <li key={card.id} className="w-[85%] max-w-sm min-w-0 shrink-0 snap-start md:w-auto md:max-w-none">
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
      <div className="mt-4 flex items-center justify-center gap-1 md:hidden">
        {cards.map((card, i) => (
          <button
            key={card.id}
            type="button"
            onClick={() => scrollToCard(i)}
            aria-label={t("explainers.goTo", { number: i + 1, total: cards.length })}
            aria-current={i === active ? "true" : undefined}
            className="grid size-8 place-items-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all",
                i === active ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
