/** Explainer diagrams of the "script-basics" area. Ids: "script-basics/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { chainDirection } from "@/features/explainers/diagrams/script-basics/chain-direction";
import { fourFormsLinks } from "@/features/explainers/diagrams/script-basics/four-forms-links";
import { chainBreak } from "@/features/explainers/diagrams/script-basics/chain-break";
import { dotsSkeleton } from "@/features/explainers/diagrams/script-basics/dots-skeleton";
import { vowelMarks } from "@/features/explainers/diagrams/script-basics/vowel-marks";
import { vowelLength } from "@/features/explainers/diagrams/script-basics/vowel-length";

export const scriptBasicsDiagrams: DiagramSet = {
  "chain-direction": chainDirection,
  "four-forms-links": fourFormsLinks,
  "chain-break": chainBreak,
  "dots-skeleton": dotsSkeleton,
  "vowel-marks": vowelMarks,
  "vowel-length": vowelLength,
};
