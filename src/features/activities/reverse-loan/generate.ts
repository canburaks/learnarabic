import type { Letter, Loan } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getLoans, getSoundGroup } from "@/lib/content/bridges";
import { getConfusableLetters, getLetter } from "@/lib/content/letters";
import { itemKey } from "@/lib/progress/item-keys";
import { sample, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { ActivityConfig } from "@/features/activities/shared/constants";
import type { QuestionBase } from "@/features/activities/types";

export interface ReverseLoanQuestion extends QuestionBase {
  loan: Loan;
  letter: Letter;
  /** Letters the learner's language merged into the highlighted sound (correct one included), shuffled. */
  choices: Letter[];
}

const buildChoices = (loan: Loan, letter: Letter): Letter[] => {
  const group = getSoundGroup(loan.audience, loan.sound)
    .map(getLetter)
    .filter((l): l is Letter => Boolean(l));
  const choices = group.some((l) => l.id === letter.id) ? group : [letter, ...group];
  if (choices.length >= 2) return shuffle(choices);
  // Degenerate group: pad with look-alikes so there is still something to choose.
  const pad = sample(getConfusableLetters(letter), ActivityConfig.easyChoices - choices.length);
  return shuffle([...choices, ...pad]);
};

export const generateReverseLoan = (
  loanIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): ReverseLoanQuestion[] => {
  const loans = getLoans(loanIds).filter((l) => getLetter(l.letterId));
  return pickSequence(
    loans,
    rounds,
    (l) => l.id,
    (l) => itemKey(ItemKind.Loan, l.id),
  ).map((loan, i) => {
    const letter = getLetter(loan.letterId) as Letter;
    return {
      id: `${i}-${loan.id}`,
      itemKey: itemKey(ItemKind.Loan, loan.id),
      loan,
      letter,
      choices: buildChoices(loan, letter),
    };
  });
};
