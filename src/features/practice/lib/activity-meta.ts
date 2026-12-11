import type { LucideIcon } from "lucide-react";
import {
  AudioLinesIcon,
  EyeIcon,
  HashIcon,
  HeadphonesIcon,
  LayersIcon,
  MessagesSquareIcon,
  PenLineIcon,
  PuzzleIcon,
  SearchIcon,
  SunMoonIcon,
  TargetIcon,
  EarIcon,
  PencilIcon,
  ArrowLeftRightIcon,
  TriangleAlertIcon,
  SignpostIcon,
} from "lucide-react";
import { ActivityType, SectionAccent } from "@/types/content";

/** What a practice type needs the learner to choose before it can start. */
export const PracticeNeed = {
  /** A set of letters (by family). */
  Letters: "letters",
  /** Exactly one letter. */
  SingleLetter: "single-letter",
  /** Which kind of item to listen to (+ letters when letters/words). */
  ItemKind: "item-kind",
  /** Nothing: uses all available content. */
  None: "none",
} as const;
export type PracticeNeed = (typeof PracticeNeed)[keyof typeof PracticeNeed];

export interface ActivityMeta {
  icon: LucideIcon;
  accent: SectionAccent;
  need: PracticeNeed;
  /** Does the activity honour the difficulty param? */
  hasDifficulty: boolean;
  /** Does the activity honour the rounds param? */
  hasRounds: boolean;
}

export const ACTIVITY_META: Record<ActivityType, ActivityMeta> = {
  [ActivityType.FormIdentify]: {
    icon: LayersIcon,
    accent: SectionAccent.Teal,
    need: PracticeNeed.Letters,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.LetterRecognize]: {
    icon: EyeIcon,
    accent: SectionAccent.Sand,
    need: PracticeNeed.Letters,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.FindLetter]: {
    icon: SearchIcon,
    accent: SectionAccent.Coral,
    need: PracticeNeed.SingleLetter,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.WordBuilder]: {
    icon: PuzzleIcon,
    accent: SectionAccent.Indigo,
    need: PracticeNeed.Letters,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.PositionPredict]: {
    icon: TargetIcon,
    accent: SectionAccent.Olive,
    need: PracticeNeed.Letters,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.DiacriticMatch]: {
    icon: AudioLinesIcon,
    accent: SectionAccent.Plum,
    need: PracticeNeed.Letters,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.SunMoonSort]: {
    icon: SunMoonIcon,
    accent: SectionAccent.Gold,
    need: PracticeNeed.None,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.NumberMatch]: {
    icon: HashIcon,
    accent: SectionAccent.Olive,
    need: PracticeNeed.None,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.PhraseMatch]: {
    icon: MessagesSquareIcon,
    accent: SectionAccent.Plum,
    need: PracticeNeed.None,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.ListenPick]: {
    icon: HeadphonesIcon,
    accent: SectionAccent.Sky,
    need: PracticeNeed.ItemKind,
    hasDifficulty: true,
    hasRounds: true,
  },
  [ActivityType.Trace]: {
    icon: PenLineIcon,
    accent: SectionAccent.Teal,
    need: PracticeNeed.SingleLetter,
    hasDifficulty: false,
    hasRounds: false,
  },
  [ActivityType.MinimalPair]: {
    icon: EarIcon,
    accent: SectionAccent.Sky,
    need: PracticeNeed.None,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.WriteRecall]: {
    icon: PencilIcon,
    accent: SectionAccent.Teal,
    need: PracticeNeed.Letters,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.ReverseLoan]: {
    icon: ArrowLeftRightIcon,
    accent: SectionAccent.Coral,
    need: PracticeNeed.None,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.FalseFriend]: {
    icon: TriangleAlertIcon,
    accent: SectionAccent.Gold,
    need: PracticeNeed.None,
    hasDifficulty: false,
    hasRounds: true,
  },
  [ActivityType.SignRead]: {
    icon: SignpostIcon,
    accent: SectionAccent.Indigo,
    need: PracticeNeed.None,
    hasDifficulty: false,
    hasRounds: true,
  },
};
