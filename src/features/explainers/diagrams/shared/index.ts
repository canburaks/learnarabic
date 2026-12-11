/** Shared diagrams any area may reuse (owned by the coordinator). */
import type { DiagramSet } from "@/features/explainers/types";
import { readingDirection } from "@/features/explainers/diagrams/shared/reading-direction";

export const sharedDiagrams: DiagramSet = {
  "reading-direction": readingDirection,
};
