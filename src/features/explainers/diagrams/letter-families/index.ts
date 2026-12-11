/** Explainer diagrams of the "letter-families" area. Ids: "letter-families/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { familyBaTaTha, familyDalDhal, familyFaQaf, familySinShin, familyTtaZza } from "./family";
import { nunYaTails } from "./nun-ya-tails";
import { noForwardJoin } from "./no-forward-join";
import { articulationAynGhayn, articulationEmphatic, articulationHhaKha, articulationKafQaf } from "./articulation";

export const letterFamiliesDiagrams: DiagramSet = {
  "family-ba-ta-tha": familyBaTaTha,
  "family-dal-dhal": familyDalDhal,
  "family-sin-shin": familySinShin,
  "family-tta-zza": familyTtaZza,
  "family-fa-qaf": familyFaQaf,
  "nun-ya-tails": nunYaTails,
  "no-forward-join": noForwardJoin,
  "articulation-hha-kha": articulationHhaKha,
  "articulation-ayn-ghayn": articulationAynGhayn,
  "articulation-kaf-qaf": articulationKafQaf,
  "articulation-emphatic": articulationEmphatic,
};
