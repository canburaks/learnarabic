import type { LetterPosition } from "@/types/content";
import { LetterPosition as Pos } from "@/types/content";

/** Positional-form colour code (docs/DESIGN.md → "Form colour code"). */
export const FORM_TEXT_CLASS: Record<LetterPosition, string> = {
  [Pos.Isolated]: "text-form-isolated",
  [Pos.Initial]: "text-form-initial",
  [Pos.Medial]: "text-form-medial",
  [Pos.Final]: "text-form-final",
};

export const FORM_BG_CLASS: Record<LetterPosition, string> = {
  [Pos.Isolated]: "bg-form-isolated",
  [Pos.Initial]: "bg-form-initial",
  [Pos.Medial]: "bg-form-medial",
  [Pos.Final]: "bg-form-final",
};

export const FORM_SOFT_BG_CLASS: Record<LetterPosition, string> = {
  [Pos.Isolated]: "bg-form-isolated/12",
  [Pos.Initial]: "bg-form-initial/12",
  [Pos.Medial]: "bg-form-medial/14",
  [Pos.Final]: "bg-form-final/12",
};

export const FORM_BORDER_CLASS: Record<LetterPosition, string> = {
  [Pos.Isolated]: "border-form-isolated",
  [Pos.Initial]: "border-form-initial",
  [Pos.Medial]: "border-form-medial",
  [Pos.Final]: "border-form-final",
};
