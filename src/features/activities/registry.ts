/**
 * Activity registry: ActivityType → component.
 * OWNER: activities agent (see PLAN.md). Replace PendingActivity entries.
 */
import { ActivityType } from "@/types/content";
import type { ActivityRegistry } from "@/features/activities/types";
import { FormIdentifyActivity } from "@/features/activities/form-identify/form-identify-activity";
import { LetterRecognizeActivity } from "@/features/activities/letter-recognize/letter-recognize-activity";
import { FindLetterActivity } from "@/features/activities/find-letter/find-letter-activity";
import { WordBuilderActivity } from "@/features/activities/word-builder/word-builder-activity";
import { PositionPredictActivity } from "@/features/activities/position-predict/position-predict-activity";
import { DiacriticMatchActivity } from "@/features/activities/diacritic-match/diacritic-match-activity";
import { SunMoonSortActivity } from "@/features/activities/sun-moon-sort/sun-moon-sort-activity";
import { NumberMatchActivity } from "@/features/activities/number-match/number-match-activity";
import { PhraseMatchActivity } from "@/features/activities/phrase-match/phrase-match-activity";
import { ListenPickActivity } from "@/features/activities/listen-pick/listen-pick-activity";
import { TraceActivity } from "@/features/activities/trace/trace-activity";
import { MinimalPairActivity } from "@/features/activities/minimal-pair/minimal-pair-activity";
import { WriteRecallActivity } from "@/features/activities/write-recall/write-recall-activity";
import { ReverseLoanActivity } from "@/features/activities/reverse-loan/reverse-loan-activity";
import { FalseFriendActivity } from "@/features/activities/false-friend/false-friend-activity";
import { SignReadActivity } from "@/features/activities/sign-read/sign-read-activity";

export const activityRegistry: ActivityRegistry = {
  [ActivityType.FormIdentify]: FormIdentifyActivity,
  [ActivityType.LetterRecognize]: LetterRecognizeActivity,
  [ActivityType.FindLetter]: FindLetterActivity,
  [ActivityType.WordBuilder]: WordBuilderActivity,
  [ActivityType.PositionPredict]: PositionPredictActivity,
  [ActivityType.DiacriticMatch]: DiacriticMatchActivity,
  [ActivityType.SunMoonSort]: SunMoonSortActivity,
  [ActivityType.NumberMatch]: NumberMatchActivity,
  [ActivityType.PhraseMatch]: PhraseMatchActivity,
  [ActivityType.ListenPick]: ListenPickActivity,
  [ActivityType.Trace]: TraceActivity,
  [ActivityType.MinimalPair]: MinimalPairActivity,
  [ActivityType.WriteRecall]: WriteRecallActivity,
  [ActivityType.ReverseLoan]: ReverseLoanActivity,
  [ActivityType.FalseFriend]: FalseFriendActivity,
  [ActivityType.SignRead]: SignReadActivity,
};
