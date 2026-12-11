/**
 * Explainer diagram registry. A diagram id is "<area>/<name>"; each area folder under
 * diagrams/ owns its own index.ts (one writer per folder), merged here.
 */
import type { DiagramDef, DiagramSet } from "@/features/explainers/types";
import { sharedDiagrams } from "@/features/explainers/diagrams/shared";
import { homeDiagrams } from "@/features/explainers/diagrams/home";
import { scriptBasicsDiagrams } from "@/features/explainers/diagrams/script-basics";
import { letterFamiliesDiagrams } from "@/features/explainers/diagrams/letter-families";
import { specialFormsDiagrams } from "@/features/explainers/diagrams/special-forms";
import { vowelsDiagrams } from "@/features/explainers/diagrams/vowels";
import { sunMoonDiagrams } from "@/features/explainers/diagrams/sun-moon";
import { numbersDiagrams } from "@/features/explainers/diagrams/numbers";
import { readingPracticeDiagrams } from "@/features/explainers/diagrams/reading-practice";
import { survivalPhrasesDiagrams } from "@/features/explainers/diagrams/survival-phrases";

const AREAS: Record<string, DiagramSet> = {
  shared: sharedDiagrams,
  home: homeDiagrams,
  "script-basics": scriptBasicsDiagrams,
  "letter-families": letterFamiliesDiagrams,
  "special-forms": specialFormsDiagrams,
  vowels: vowelsDiagrams,
  "sun-moon": sunMoonDiagrams,
  numbers: numbersDiagrams,
  "reading-practice": readingPracticeDiagrams,
  "survival-phrases": survivalPhrasesDiagrams,
};

export const getDiagram = (id: string): DiagramDef | undefined => {
  const [area, name] = id.split("/");
  return area && name ? AREAS[area]?.[name] : undefined;
};
