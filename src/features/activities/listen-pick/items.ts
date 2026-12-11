import type { ItemKind } from "@/types/content";
import { ItemKind as Kind } from "@/types/content";
import { getAllLetters, getLetter } from "@/lib/content/letters";
import { getAllWords, getWord, wordNamespace } from "@/lib/content/words";
import {
  getAllDiacritics,
  getAllNumbers,
  getAllPhrases,
  getDiacritic,
  getNumber,
  getPhrase,
} from "@/lib/content/glossary";
import { getAllFalseFriends, getAllLoans, getFalseFriend, getLoan } from "@/lib/content/bridges";
import { Namespace } from "@/config/i18n";
import type { Locale } from "@/config/i18n";

/** Anything the learner can listen to and pick, normalised across item kinds. */
export interface ListenItem {
  id: string;
  kind: ItemKind;
  /** Arabic shown in the choices. */
  arabic: string;
  /** Text sent to speech synthesis. */
  speakText: string;
  /** i18n key of the transliteration / name shown when audio is unavailable. */
  hintKey?: string;
  /** Literal hint (e.g. digits of a number) when there is no i18n key. */
  hintText?: string;
}

const resolvers: Record<ItemKind, (id: string) => ListenItem | undefined> = {
  [Kind.Letter]: (id) => {
    const letter = getLetter(id);
    return (
      letter && {
        id,
        kind: Kind.Letter,
        arabic: letter.char,
        speakText: letter.char,
        hintKey: `${Namespace.Letters}:${id}.name`,
      }
    );
  },
  [Kind.Word]: (id) => {
    const word = getWord(id);
    return (
      word && {
        id,
        kind: Kind.Word,
        arabic: word.voweled,
        speakText: word.voweled,
        hintKey: `${wordNamespace(word.collection)}:${id}.translit`,
      }
    );
  },
  [Kind.Phrase]: (id) => {
    const phrase = getPhrase(id);
    return (
      phrase && {
        id,
        kind: Kind.Phrase,
        arabic: phrase.voweled,
        speakText: phrase.voweled,
        hintKey: `${Namespace.Phrases}:${id}.translit`,
      }
    );
  },
  [Kind.Number]: (id) => {
    const n = getNumber(id);
    return (
      n && {
        id,
        kind: Kind.Number,
        arabic: n.word || n.digits,
        speakText: n.word || n.digits,
        hintText: String(n.value),
      }
    );
  },
  [Kind.Diacritic]: (id) => {
    const d = getDiacritic(id);
    return (
      d && {
        id,
        kind: Kind.Diacritic,
        arabic: d.sample,
        speakText: d.sample,
        hintKey: `${Namespace.Diacritics}:${id}.name`,
      }
    );
  },
  // Minimal pairs are drilled by the minimal-pair activity, not listen-pick.
  [Kind.Contrast]: () => undefined,
  [Kind.Loan]: (id) => {
    const loan = getLoan(id);
    return loan && { id, kind: Kind.Loan, arabic: loan.voweled, speakText: loan.voweled, hintText: loan.word };
  },
  [Kind.FalseFriend]: (id) => {
    const friend = getFalseFriend(id);
    return (
      friend && {
        id,
        kind: Kind.FalseFriend,
        arabic: friend.voweled,
        speakText: friend.voweled,
        hintKey: `${Namespace.FalseFriends}:${id}.arabicMeaning`,
      }
    );
  },
};

export const resolveListenItem = (kind: ItemKind, id: string): ListenItem | undefined => resolvers[kind](id);

/** Every item of a kind (decoy pool). */
/** Loans and false friends come from the learner's own audience only. */
export const listenPoolFor = (kind: ItemKind, locale: Locale): ListenItem[] => {
  const ids: Record<ItemKind, () => string[]> = {
    [Kind.Letter]: () => getAllLetters().map((l) => l.id),
    [Kind.Word]: () => getAllWords().map((w) => w.id),
    [Kind.Phrase]: () => getAllPhrases(locale).map((p) => p.id),
    [Kind.Number]: () => getAllNumbers().map((n) => n.id),
    [Kind.Diacritic]: () => getAllDiacritics().map((d) => d.id),
    [Kind.Contrast]: () => [],
    [Kind.Loan]: () => getAllLoans(locale).map((l) => l.id),
    [Kind.FalseFriend]: () => getAllFalseFriends(locale).map((f) => f.id),
  };
  return ids[kind]()
    .map((id) => resolveListenItem(kind, id))
    .filter((item): item is ListenItem => Boolean(item));
};
