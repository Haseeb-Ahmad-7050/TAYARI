import sample from "./mock_test_sample.json";
import { FULL_QUESTION_POOL } from "./questions.js";

const OPTION_KEYS = ["a", "b", "c", "d"];

const SUBJECT_ID_BY_NAME = {
  Biology: "biology",
  Chemistry: "chemistry",
  Physics: "physics",
  English: "english",
  Math: "math",
  "Logical Reasoning": "logical",
};

export const MOCK_TEST_META = {
  testName: sample.test_name,
  paperId: sample.paper_id,
  totalQuestions: sample.total_questions,
  durationMinutes: sample.duration_minutes,
  negativeMarking: Boolean(sample.negative_marking),
  subjects: sample.subjects,
};

const SAMPLE_QUESTIONS_MAPPED = sample.questions.map((question) => {
  const correctKey = String(question.correct_answer || "").toLowerCase();
  return {
    id: question.question_number,
    number: question.question_number,
    subject: question.subject,
    subjectId: SUBJECT_ID_BY_NAME[question.subject] || question.subject.toLowerCase(),
    question: question.question_text,
    options: OPTION_KEYS.map((key) => question.options?.[key] ?? ""),
    correctAnswer: Math.max(0, OPTION_KEYS.indexOf(correctKey)),
  };
});

const EXTRA_MATH_QUESTIONS = FULL_QUESTION_POOL
  .filter((q) => q.subject === "Math")
  .map((q, idx) => ({
    id: 5000 + idx,
    number: 201 + idx,
    subject: "Math",
    subjectId: "math",
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
  }));

export const MOCK_TEST_QUESTIONS = [...SAMPLE_QUESTIONS_MAPPED, ...EXTRA_MATH_QUESTIONS];

export function countQuestionsForSubjects(selectedSubjectIds) {
  return MOCK_TEST_QUESTIONS.filter((question) => selectedSubjectIds.has(question.subjectId)).length;
}

/**
 * Build an in-order paper from the sample, limited to the selected subjects
 * and question count. Shares are proportional to how the sample paper is split.
 */
export function buildMockSession(selectedSubjectIds, questionCount) {
  const pool = MOCK_TEST_QUESTIONS.filter((question) => selectedSubjectIds.has(question.subjectId));
  const source = pool.length ? pool : MOCK_TEST_QUESTIONS;
  if (questionCount >= source.length) return source.slice();

  const groups = [];
  const indexBySubject = new Map();
  source.forEach((question) => {
    if (!indexBySubject.has(question.subjectId)) {
      indexBySubject.set(question.subjectId, groups.length);
      groups.push([]);
    }
    groups[indexBySubject.get(question.subjectId)].push(question);
  });

  const quotas = groups.map((group) => {
    const exact = (group.length / source.length) * questionCount;
    return { group, take: Math.floor(exact), remainder: exact - Math.floor(exact) };
  });

  let assigned = quotas.reduce((sum, quota) => sum + quota.take, 0);
  [...quotas]
    .sort((a, b) => b.remainder - a.remainder)
    .forEach((quota) => {
      if (assigned >= questionCount) return;
      if (quota.take < quota.group.length) {
        quota.take += 1;
        assigned += 1;
      }
    });

  const picked = quotas.flatMap((quota) => quota.group.slice(0, quota.take));
  picked.sort((a, b) => a.number - b.number);
  return picked;
}
