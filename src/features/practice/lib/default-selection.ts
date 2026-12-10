import { ItemKind } from "@/types/content";
import { getCoreLetters } from "@/lib/content/letters";
import { PracticeConfig } from "@/features/practice/constants";
import type { PracticeSelection } from "@/features/practice/lib/build-spec";
import { wordsContainingLetter } from "@/features/practice/lib/content-sets";

export const createDefaultSelection = (): PracticeSelection => {
  const core = getCoreLetters();
  const firstWithWords = core.find((l) => wordsContainingLetter(l.id).length > 0) ?? core[0];
  return {
    letterIds: core.map((l) => l.id),
    singleLetterId: firstWithWords?.id ?? "",
    itemKind: ItemKind.Letter,
    rounds: PracticeConfig.defaultRounds,
    difficulty: null,
  };
};
