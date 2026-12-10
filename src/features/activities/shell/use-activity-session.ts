import { useCallback, useMemo, useState } from "react";
import type { QuestionBase } from "@/features/activities/types";
import { useHydrated } from "@/hooks/use-hydrated";
import { type ActivityResult, useProgressStore } from "@/stores/progress-store";

export const SessionPhase = {
  Answering: "answering",
  Feedback: "feedback",
  Summary: "summary",
} as const;
export type SessionPhase = (typeof SessionPhase)[keyof typeof SessionPhase];

interface Options<Q extends QuestionBase> {
  activityKey: string;
  /** Builds a fresh question set (called on mount and on restart). */
  generate: () => Q[];
  onComplete?: (result: ActivityResult) => void;
}

/**
 * Shared state machine for every quiz-style activity:
 * answering → feedback → (next question | summary). Records mastery per answer
 * and the activity result at the end.
 */
export const useActivitySession = <Q extends QuestionBase>({ activityKey, generate, onComplete }: Options<Q>) => {
  const [seed, setSeed] = useState(0);
  // Questions are random and adaptive (read stored mastery), so they are only
  // generated on the client after the stores hydrate — never during SSR.
  const isHydrated = useHydrated();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo<Q[]>(() => (isHydrated ? generate() : []), [seed, isHydrated]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<SessionPhase>(SessionPhase.Answering);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  /** Optional id of what the learner picked (for choice highlighting). */
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const recordAnswer = useProgressStore((s) => s.recordAnswer);
  const recordActivity = useProgressStore((s) => s.recordActivity);

  const current = questions[index];
  const total = questions.length;

  const submit = useCallback(
    (isCorrect: boolean, answerId: string | null = null) => {
      if (phase !== SessionPhase.Answering || !current) return;
      recordAnswer(current.itemKey, isCorrect);
      setSelectedAnswer(answerId);
      setLastAnswerCorrect(isCorrect);
      if (isCorrect) setCorrectCount((c) => c + 1);
      setPhase(SessionPhase.Feedback);
    },
    [phase, current, recordAnswer],
  );

  const next = useCallback(() => {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setLastAnswerCorrect(null);
      setSelectedAnswer(null);
      setPhase(SessionPhase.Answering);
      return;
    }
    const result = { correct: correctCount, total };
    recordActivity(activityKey, result);
    onComplete?.(result);
    setPhase(SessionPhase.Summary);
  }, [index, total, correctCount, activityKey, recordActivity, onComplete]);

  const restart = useCallback(() => {
    setSeed((s) => s + 1);
    setIndex(0);
    setCorrectCount(0);
    setLastAnswerCorrect(null);
    setSelectedAnswer(null);
    setPhase(SessionPhase.Answering);
  }, []);

  return {
    isReady: isHydrated,
    questions,
    current,
    index,
    total,
    phase,
    lastAnswerCorrect,
    selectedAnswer,
    correctCount,
    submit,
    next,
    restart,
  };
};

export type ActivitySession<Q extends QuestionBase> = ReturnType<typeof useActivitySession<Q>>;
