import homeExplainers from "@/content/home/explainers.json";

/** One card of the home explainer deck; text: home → explainers.cards.<id>.* */
export interface HomeExplainerCard {
  id: string;
  /** "<area>/<name>" in src/features/explainers/diagram-registry.ts */
  diagram: string;
}

export const getHomeExplainers = (): HomeExplainerCard[] => homeExplainers.cards;
