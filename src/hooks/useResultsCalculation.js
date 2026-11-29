import { useMemo } from "react";

export function useResultsCalculation(results, config = {}) {
  const {
    subjectKey = "subject",
    difficultyKey = "difficulty",
    subjectConfig = {},
  } = config;

  return useMemo(() => {
    if (!results?.length) {
      return {
        correct: 0,
        total: 0,
        accuracy: 0,
        bySubject: {},
        byDifficulty: {},
        subjectStats: {},
      };
    }

    const total = results.length;
    const correct = results.filter((r) => r.isCorrect).length;
    const accuracy = Math.round((correct / total) * 100);

    const bySubject = results.reduce((acc, r) => {
      const key = r[subjectKey] || "General";
      if (!acc[key]) acc[key] = { correct: 0, total: 0 };
      acc[key].total++;
      if (r.isCorrect) acc[key].correct++;
      return acc;
    }, {});

    const byDifficulty = results.reduce((acc, r) => {
      const key = r[difficultyKey] || "Mixed";
      if (!acc[key]) acc[key] = { correct: 0, total: 0 };
      acc[key].total++;
      if (r.isCorrect) acc[key].correct++;
      return acc;
    }, {});

    const subjectStats = {};
    Object.entries(subjectConfig).forEach(([key, config]) => {
      const subjectResults = results.filter((r) => r[subjectKey] === key);
      const subjectCorrect = subjectResults.filter((r) => r.isCorrect).length;
      subjectStats[key] = {
        total: subjectResults.length,
        correct: subjectCorrect,
        percentage: subjectResults.length > 0 ? Math.round((subjectCorrect / subjectResults.length) * 100) : 0,
        ...config,
      };
    });

    return { correct, total, accuracy, bySubject, byDifficulty, subjectStats };
  }, [results, subjectKey, difficultyKey, subjectConfig]);
}