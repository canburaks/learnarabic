/** Explainer diagrams of the "numbers" area. Ids: "numbers/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { digitsDirection } from "@/features/explainers/diagrams/numbers/digits-direction";
import { digitString } from "@/features/explainers/diagrams/numbers/digit-string";
import { onesThenTens } from "@/features/explainers/diagrams/numbers/ones-then-tens";

export const numbersDiagrams: DiagramSet = {
  "digits-direction": digitsDirection,
  "digit-string": digitString,
  "ones-then-tens": onesThenTens,
};
