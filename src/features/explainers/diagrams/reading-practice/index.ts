/** Explainer diagrams of the "reading-practice" area. Ids: "reading-practice/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { twoMeaningsMusafir, twoMeaningsSafar } from "@/features/explainers/diagrams/reading-practice/two-meanings";
import { mergedLetters } from "@/features/explainers/diagrams/reading-practice/merged-letters";
import { signBoard } from "@/features/explainers/diagrams/reading-practice/sign-board";
import { vowelsFade } from "@/features/explainers/diagrams/reading-practice/vowels-fade";

export const readingPracticeDiagrams: DiagramSet = {
  "two-meanings-musafir": twoMeaningsMusafir,
  "two-meanings-safar": twoMeaningsSafar,
  "merged-letters": mergedLetters,
  "sign-board": signBoard,
  "vowels-fade": vowelsFade,
};
