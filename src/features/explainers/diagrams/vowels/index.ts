/** Explainer diagrams of the "vowels" area. Ids: "vowels/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { markRow } from "@/features/explainers/diagrams/vowels/mark-row";
import { longVowelBars } from "@/features/explainers/diagrams/vowels/long-vowel-bars";
import { shaddaTiming } from "@/features/explainers/diagrams/vowels/shadda-timing";
import { syllableBlocks } from "@/features/explainers/diagrams/vowels/syllable-blocks";

export const vowelsDiagrams: DiagramSet = {
  "mark-positions": markRow({ ids: ["fatha", "kasra", "damma"], prefix: "b", caption: "marks" }),
  "long-vowel-bars": longVowelBars,
  "shadda-timing": shaddaTiming,
  "tanwin-endings": markRow({
    ids: ["tanwin-fath", "tanwin-kasr", "tanwin-damm"],
    prefix: "-",
    caption: "doubled",
  }),
  "syllable-blocks": syllableBlocks,
};
