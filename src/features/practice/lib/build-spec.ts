import { type ActivitySpec, ActivityType, type Difficulty, ItemKind } from "@/types/content";
import { getAllDiacritics, getAllNumbers, getAllPhrases } from "@/lib/content/glossary";
import { getAllFalseFriends, getAllLoans, getAllMinimalPairs } from "@/lib/content/bridges";
import { getAllWords } from "@/lib/content/words";
import { WordTag } from "@/types/content";
import { sunMoonWords, wordsContainingLetter, wordsWithinLetters } from "@/features/practice/lib/content-sets";

/** What the learner chose in the configuration panel. */
export interface PracticeSelection {
  letterIds: string[];
  singleLetterId: string;
  itemKind: ItemKind;
  rounds: number;
  /** null → follow the learner's global difficulty setting. */
  difficulty: Difficulty | null;
}

const ids = (items: ReadonlyArray<{ id: string }>) => items.map((i) => i.id);

const listenIds = (s: PracticeSelection): string[] => {
  switch (s.itemKind) {
    case ItemKind.Letter:
      return s.letterIds;
    case ItemKind.Word:
      return ids(wordsWithinLetters(s.letterIds));
    case ItemKind.Phrase:
      return ids(getAllPhrases());
    case ItemKind.Number:
      return ids(getAllNumbers());
    case ItemKind.Diacritic:
      return ids(getAllDiacritics());
    case ItemKind.Loan:
      return ids(getAllLoans());
    case ItemKind.FalseFriend:
      return ids(getAllFalseFriends());
    case ItemKind.Contrast:
      return [];
  }
};

/**
 * Builds the activity spec from ALL available content at runtime.
 * Returns null when the chosen set is empty (the UI shows an empty state).
 */
export const buildPracticeSpec = (type: ActivityType, s: PracticeSelection): ActivitySpec | null => {
  const base = { rounds: s.rounds, difficulty: s.difficulty ?? undefined };
  switch (type) {
    case ActivityType.FormIdentify:
    case ActivityType.LetterRecognize:
      return s.letterIds.length > 0 ? { activity: type, params: { ...base, letterIds: s.letterIds } } : null;
    case ActivityType.FindLetter: {
      const wordIds = ids(wordsContainingLetter(s.singleLetterId));
      return wordIds.length > 0 ? { activity: type, params: { ...base, letterId: s.singleLetterId, wordIds } } : null;
    }
    case ActivityType.WordBuilder:
    case ActivityType.PositionPredict: {
      const wordIds = ids(wordsWithinLetters(s.letterIds));
      return wordIds.length > 0 ? { activity: type, params: { ...base, wordIds } } : null;
    }
    case ActivityType.DiacriticMatch: {
      const diacriticIds = ids(getAllDiacritics());
      return diacriticIds.length > 0 && s.letterIds.length > 0
        ? { activity: type, params: { ...base, diacriticIds, letterIds: s.letterIds } }
        : null;
    }
    case ActivityType.SunMoonSort: {
      const wordIds = ids(sunMoonWords());
      return wordIds.length > 0 ? { activity: type, params: { ...base, wordIds } } : null;
    }
    case ActivityType.NumberMatch: {
      const numberIds = ids(getAllNumbers());
      return numberIds.length > 1 ? { activity: type, params: { ...base, numberIds } } : null;
    }
    case ActivityType.PhraseMatch: {
      const phraseIds = ids(getAllPhrases());
      return phraseIds.length > 1 ? { activity: type, params: { ...base, phraseIds } } : null;
    }
    case ActivityType.ListenPick: {
      const itemIds = listenIds(s);
      return itemIds.length > 1 ? { activity: type, params: { ...base, itemKind: s.itemKind, itemIds } } : null;
    }
    case ActivityType.Trace:
      return s.singleLetterId ? { activity: type, params: { letterId: s.singleLetterId } } : null;
    case ActivityType.MinimalPair: {
      const pairIds = ids(getAllMinimalPairs());
      return pairIds.length > 0 ? { activity: type, params: { ...base, pairIds } } : null;
    }
    case ActivityType.WriteRecall:
      return s.letterIds.length > 0 ? { activity: type, params: { ...base, letterIds: s.letterIds } } : null;
    case ActivityType.ReverseLoan: {
      const loanIds = ids(getAllLoans());
      return loanIds.length > 0 ? { activity: type, params: { ...base, loanIds } } : null;
    }
    case ActivityType.FalseFriend: {
      const friendIds = ids(getAllFalseFriends());
      return friendIds.length > 0 ? { activity: type, params: { ...base, friendIds } } : null;
    }
    case ActivityType.SignRead: {
      const wordIds = ids(getAllWords().filter((w) => w.tags.includes(WordTag.Sign)));
      return wordIds.length > 1 ? { activity: type, params: { ...base, wordIds } } : null;
    }
  }
};
