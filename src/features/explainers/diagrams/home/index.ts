/** Explainer diagrams of the "home" area. Ids: "home/<name>". */
import type { DiagramSet } from "@/features/explainers/types";
import { oneLetterForms } from "@/features/explainers/diagrams/home/one-letter-forms";
import { breakAfter } from "@/features/explainers/diagrams/home/break-after";
import { dotsMakeLetter } from "@/features/explainers/diagrams/home/dots-make-letter";
import { vowelsOptional } from "@/features/explainers/diagrams/home/vowels-optional";
import { silentLam } from "@/features/explainers/diagrams/home/silent-lam";
import { howLearn } from "@/features/explainers/diagrams/home/how-learn";
import { howRecogniseWrite } from "@/features/explainers/diagrams/home/how-recognise-write";
import { howReview } from "@/features/explainers/diagrams/home/how-review";

export const homeDiagrams: DiagramSet = {
  "one-letter-forms": oneLetterForms,
  "break-after": breakAfter,
  "dots-make-letter": dotsMakeLetter,
  "vowels-optional": vowelsOptional,
  "silent-lam": silentLam,
  "how-learn": howLearn,
  "how-recognise-write": howRecogniseWrite,
  "how-review": howReview,
};
