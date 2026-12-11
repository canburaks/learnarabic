/** Explainer diagrams of the "special-forms" area. Ids: "special-forms/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { hamzaSeats } from "@/features/explainers/diagrams/special-forms/hamza-seats";
import { seatRanking } from "@/features/explainers/diagrams/special-forms/seat-ranking";
import { taMarbutaPause } from "@/features/explainers/diagrams/special-forms/ta-marbuta-pause";
import { maqsuraDots } from "@/features/explainers/diagrams/special-forms/maqsura-dots";
import { lamAlifFuse } from "@/features/explainers/diagrams/special-forms/lam-alif-fuse";

export const specialFormsDiagrams: DiagramSet = {
  "hamza-seats": hamzaSeats,
  "seat-ranking": seatRanking,
  "ta-marbuta-pause": taMarbutaPause,
  "maqsura-dots": maqsuraDots,
  "lam-alif-fuse": lamAlifFuse,
};
