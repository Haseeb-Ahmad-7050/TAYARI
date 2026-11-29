import { useState, useCallback, useMemo, useEffect } from "react";

/**
 * Core navigation state and actions
 */
export function useQuestionNavigation(questions, { onComplete } = {}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => new Array(questions?.length ?? 0).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Reset answers when questions array changes length
  useEffect(() => {
    setAnswers(new Array(questions?.length ?? 0).fill(null));
    setCurrentIndex(0);
    setIsSubmitted(false);
    setShowExplanation(false);
  }, [questions?.length]);

  const currentQuestion = useMemo(
    () => questions?.[currentIndex] ?? questions?.[0] ?? null,
    [questions, currentIndex]
  );

  const answeredCount = useMemo(
    () => answers.filter((a) => a !== null).length,
    [answers]
  );

  const isLast = currentIndex === (questions?.length ?? 1) - 1;
  const progress = useMemo(
    () => questions?.length ? ((currentIndex + 1) / questions.length) * 100 : 0,
    [questions?.length, currentIndex]
  );

  const answer = useCallback((index) => {
    if (!isSubmitted && currentQuestion) {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = index;
        return next;
      });
    }
  }, [currentIndex, isSubmitted, currentQuestion]);

  const submit = useCallback(() => {
    if (!questions?.length) return;
    setIsSubmitted(true);
    setShowExplanation(false);
    const results = questions.map((q, i) => ({
      question: q,
      selectedAnswer: answers[i],
      correctAnswer: q.correctAnswer,
      isCorrect: answers[i] === q.correctAnswer,
      timestamp: Date.now(),
    }));
    onComplete?.(results);
  }, [questions, answers, onComplete]);

  const goTo = useCallback((target) => {
    if (target === "submit") {
      submit();
      return;
    }
    const nextIndex = typeof target === "number" ? target : currentIndex + 1;
    if (nextIndex >= 0 && nextIndex < (questions?.length ?? 0)) {
      setCurrentIndex(nextIndex);
      setShowExplanation(false);
    }
  }, [currentIndex, questions?.length, submit]);

  const next = useCallback(() => goTo(currentIndex + 1), [goTo, currentIndex]);
  const previous = useCallback(() => goTo(currentIndex - 1), [goTo, currentIndex]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setAnswers(new Array(questions?.length ?? 0).fill(null));
    setIsSubmitted(false);
    setShowExplanation(false);
  }, [questions?.length]);

  return {
    // State
    currentIndex,
    currentQuestion,
    answers,
    isSubmitted,
    showExplanation,
    answeredCount,
    isLast,
    progress,
    // Actions
    answer,
    goTo,
    next,
    previous,
    submit,
    restart,
    setShowExplanation,
  };
}