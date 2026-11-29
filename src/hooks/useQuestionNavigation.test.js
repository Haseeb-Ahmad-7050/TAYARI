import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useQuestionNavigation } from "./useQuestionNavigation.js";

const mockQuestions = [
  { id: 1, question: "Q1", options: ["A", "B"], correctAnswer: 0 },
  { id: 2, question: "Q2", options: ["A", "B"], correctAnswer: 1 },
  { id: 3, question: "Q3", options: ["A", "B"], correctAnswer: 0 },
];

describe("useQuestionNavigation", () => {
  it("initializes with first question", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.currentQuestion?.id).toBe(1);
    expect(result.current.answers).toEqual([null, null, null]);
    expect(result.current.isSubmitted).toBe(false);
    expect(result.current.progress).toBeCloseTo(33.33, 1);
  });

  it("records answer correctly", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.answer(1);
    });

    expect(result.current.answers).toEqual([1, null, null]);
    expect(result.current.answeredCount).toBe(1);
  });

  it("does not record answer after submit", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.submit();
    });

    act(() => {
      result.current.answer(0);
    });

    expect(result.current.answers).toEqual([null, null, null]);
  });

  it("navigates next and previous", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.next();
    });

    expect(result.current.currentIndex).toBe(1);
    expect(result.current.currentQuestion?.id).toBe(2);

    act(() => {
      result.current.previous();
    });

    expect(result.current.currentIndex).toBe(0);
  });

  it("goTo navigates to specific index", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.goTo(2);
    });

    expect(result.current.currentIndex).toBe(2);
    expect(result.current.currentQuestion?.id).toBe(3);
  });

  it("goTo submit calls submit", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.goTo("submit");
    });

    expect(result.current.isSubmitted).toBe(true);
  });

  it("calculates results correctly on submit", () => {
    const onComplete = vi.fn();
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions, { onComplete })
    );

    act(() => {
      result.current.answer(0); // Correct for Q1
    });

    act(() => {
      result.current.next();
      result.current.answer(0); // Incorrect for Q2 (correct is 1)
    });

    act(() => {
      result.current.submit();
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    const results = onComplete.mock.calls[0][0];
    expect(results[0].isCorrect).toBe(true);
    expect(results[1].isCorrect).toBe(false);
    expect(results[2].isCorrect).toBe(false); // Unanswered
  });

  it("restart resets all state", () => {
    const { result } = renderHook(() =>
      useQuestionNavigation(mockQuestions)
    );

    act(() => {
      result.current.answer(0);
      result.current.next();
      result.current.answer(1);
      result.current.submit();
    });

    act(() => {
      result.current.restart();
    });

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.answers).toEqual([null, null, null]);
    expect(result.current.isSubmitted).toBe(false);
    expect(result.current.showExplanation).toBe(false);
  });

  it("resets answers when questions length changes", () => {
    const { result, rerender } = renderHook(
      ({ questions }) => useQuestionNavigation(questions),
      { initialProps: { questions: mockQuestions } }
    );

    act(() => {
      result.current.answer(0);
      result.current.next();
      result.current.answer(1);
    });

    const newQuestions = [
      ...mockQuestions,
      { id: 4, question: "Q4", options: ["A", "B"], correctAnswer: 1 },
    ];

    rerender({ questions: newQuestions });

    expect(result.current.answers).toEqual([null, null, null, null]);
    expect(result.current.currentIndex).toBe(0);
  });
});
