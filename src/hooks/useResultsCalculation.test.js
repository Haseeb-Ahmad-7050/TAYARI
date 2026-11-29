import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useResultsCalculation } from "./useResultsCalculation.js";

const mockResults = [
  {
    subject: "Biology",
    difficulty: "Easy",
    isCorrect: true,
    correctAnswer: 0,
    selectedAnswer: 0,
  },
  {
    subject: "Biology",
    difficulty: "Medium",
    isCorrect: false,
    correctAnswer: 1,
    selectedAnswer: 0,
  },
  {
    subject: "Chemistry",
    difficulty: "Easy",
    isCorrect: true,
    correctAnswer: 0,
    selectedAnswer: 0,
  },
  {
    subject: "Chemistry",
    difficulty: "Hard",
    isCorrect: true,
    correctAnswer: 1,
    selectedAnswer: 1,
  },
];

const subjectConfig = {
  Biology: { name: "Biology", color: "#268c59" },
  Chemistry: { name: "Chemistry", color: "#bf7d1a" },
};

describe("useResultsCalculation", () => {
  it("calculates overall stats correctly", () => {
    const { result } = renderHook(() =>
      useResultsCalculation(mockResults, { subjectConfig })
    );

    expect(result.current.total).toBe(4);
    expect(result.current.correct).toBe(3);
    expect(result.current.accuracy).toBe(75);
  });

  it("calculates bySubject correctly", () => {
    const { result } = renderHook(() =>
      useResultsCalculation(mockResults, { subjectConfig })
    );

    expect(result.current.bySubject.Biology).toEqual({
      correct: 1,
      total: 2,
    });
    expect(result.current.bySubject.Chemistry).toEqual({
      correct: 2,
      total: 2,
    });
  });

  it("calculates byDifficulty correctly", () => {
    const { result } = renderHook(() =>
      useResultsCalculation(mockResults, { subjectConfig })
    );

    expect(result.current.byDifficulty.Easy).toEqual({
      correct: 2,
      total: 2,
    });
    expect(result.current.byDifficulty.Medium).toEqual({
      correct: 0,
      total: 1,
    });
    expect(result.current.byDifficulty.Hard).toEqual({
      correct: 1,
      total: 1,
    });
  });

  it("calculates subjectStats with config", () => {
    const { result } = renderHook(() =>
      useResultsCalculation(mockResults, { subjectConfig })
    );

    const { subjectStats } = result.current;
    expect(subjectStats.Biology).toEqual({
      name: "Biology",
      color: "#268c59",
      correct: 1,
      total: 2,
      percentage: 50,
    });
    expect(subjectStats.Chemistry).toEqual({
      name: "Chemistry",
      color: "#bf7d1a",
      correct: 2,
      total: 2,
      percentage: 100,
    });
  });

  it("handles empty results", () => {
    const { result } = renderHook(() =>
      useResultsCalculation([], { subjectConfig })
    );

    expect(result.current.total).toBe(0);
    expect(result.current.correct).toBe(0);
    expect(result.current.accuracy).toBe(0);
    expect(result.current.bySubject).toEqual({});
    expect(result.current.byDifficulty).toEqual({});
    expect(result.current.subjectStats).toEqual({});
  });

  it("handles missing subject/difficulty with defaults", () => {
    const resultsWithMissing = [
      { isCorrect: true },
      { subject: "Unknown", difficulty: "Unknown", isCorrect: false },
    ];

    const { result } = renderHook(() =>
      useResultsCalculation(resultsWithMissing, { subjectConfig })
    );

    expect(result.current.bySubject.General).toEqual({
      correct: 1,
      total: 1,
    });
    expect(result.current.bySubject.Unknown).toEqual({
      correct: 0,
      total: 1,
    });
    expect(result.current.byDifficulty.Mixed).toEqual({
      correct: 1,
      total: 1,
    });
    expect(result.current.byDifficulty.Unknown).toEqual({
      correct: 0,
      total: 1,
    });
  });

  it("custom subjectKey and difficultyKey", () => {
    const customResults = [
      { category: "Math", level: "Beginner", isCorrect: true },
      { category: "Math", level: "Advanced", isCorrect: false },
    ];

    const { result } = renderHook(() =>
      useResultsCalculation(customResults, {
        subjectKey: "category",
        difficultyKey: "level",
      })
    );

    expect(result.current.bySubject.Math).toEqual({
      correct: 1,
      total: 2,
    });
    expect(result.current.byDifficulty.Beginner).toEqual({
      correct: 1,
      total: 1,
    });
    expect(result.current.byDifficulty.Advanced).toEqual({
      correct: 0,
      total: 1,
    });
  });
});
