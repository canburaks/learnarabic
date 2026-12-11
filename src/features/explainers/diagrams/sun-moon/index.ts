/** Explainer diagrams of the "sun-moon" area. Ids: "sun-moon/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { articleAttach } from "@/features/explainers/diagrams/sun-moon/article-attach";
import { lamSun, lamMoon } from "@/features/explainers/diagrams/sun-moon/lam-rule";
import { decideFork } from "@/features/explainers/diagrams/sun-moon/decide-fork";

export const sunMoonDiagrams: DiagramSet = {
  "article-attach": articleAttach,
  "lam-sun": lamSun,
  "lam-moon": lamMoon,
  "decide-fork": decideFork,
};
