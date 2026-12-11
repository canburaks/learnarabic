/** Explainer diagrams of the "survival-phrases" area. Ids: "survival-phrases/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { writtenSpoken } from "@/features/explainers/diagrams/survival-phrases/written-spoken";
import { callReply } from "@/features/explainers/diagrams/survival-phrases/call-reply";

export const survivalPhrasesDiagrams: DiagramSet = {
  "written-spoken": writtenSpoken,
  "call-reply": callReply,
};
