import type { FalseFriend } from "@/types/content";
import { ItemKind } from "@/types/content";
import { LearningConfig } from "@/config/learning";
import { getFalseFriends } from "@/lib/content/bridges";
import { itemKey } from "@/lib/progress/item-keys";
import { sample, shuffle } from "@/features/activities/generators/random";
import { pickSequence } from "@/features/activities/generators/sequence";
import { ActivityConfig } from "@/features/activities/shared/constants";
import type { QuestionBase } from "@/features/activities/types";

export const ChoiceRole = { Correct: "correct", Trap: "trap", Other: "other" } as const;
export type ChoiceRole = (typeof ChoiceRole)[keyof typeof ChoiceRole];

export interface FriendChoice {
  /** Unique within the question; also the id handed to the choice grid. */
  id: string;
  role: ChoiceRole;
  /** Friend whose locale text provides this choice (arabicMeaning, or turkishMeaning for the trap). */
  friendId: string;
}

export interface FalseFriendQuestion extends QuestionBase {
  friend: FalseFriend;
  /** Priority order (correct, trap, then others); the component drops duplicate texts and shuffles. */
  choices: FriendChoice[];
  /** Display order for the surviving choices. */
  order: string[];
}

export const CORRECT_CHOICE_ID = "correct";
export const TRAP_CHOICE_ID = "trap";

export const generateFalseFriend = (
  friendIds: string[],
  rounds: number = LearningConfig.defaultRounds,
): FalseFriendQuestion[] => {
  const friends = getFalseFriends(friendIds);
  return pickSequence(
    friends,
    rounds,
    (f) => f.id,
    (f) => itemKey(ItemKind.FalseFriend, f.id),
  ).map((friend, i) => {
    const others = sample(
      friends.filter((f) => f.id !== friend.id),
      ActivityConfig.normalChoices,
    );
    const choices: FriendChoice[] = [
      { id: CORRECT_CHOICE_ID, role: ChoiceRole.Correct, friendId: friend.id },
      { id: TRAP_CHOICE_ID, role: ChoiceRole.Trap, friendId: friend.id },
      ...others.map((o) => ({ id: `other-${o.id}`, role: ChoiceRole.Other, friendId: o.id })),
    ];
    return {
      id: `${i}-${friend.id}`,
      itemKey: itemKey(ItemKind.FalseFriend, friend.id),
      friend,
      choices,
      order: shuffle(choices.map((c) => c.id)),
    };
  });
};
