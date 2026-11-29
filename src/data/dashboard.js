import { BOOKS_BY_EXAM } from "./practice.js";

const BASE_SESSIONS_BY_SUBJECT = {
  Biology: { subject: "Biology • Ch. 4", progress: "7 / 20", score: "64%", status: "In progress", scoreTone: "warning" },
  Math: { subject: "Math • Ch. 4", progress: "12 / 20", score: "68%", status: "In progress", scoreTone: "warning" },
  Chemistry: { subject: "Chemistry • Ch. 2", progress: "20 / 20", score: "72%", status: "Completed", scoreTone: "success" },
  Physics: { subject: "Physics • Ch. 1", progress: "15 / 20", score: "72%", status: "Completed", scoreTone: "success" },
  English: { subject: "English • Grammar", progress: "18 / 20", score: "80%", status: "Completed", scoreTone: "success" },
  "Logical Reasoning": { subject: "Logical Reasoning", progress: "10 / 15", score: "67%", status: "In progress", scoreTone: "warning" },
};

export function getDashboardDataForExam(exam = "MDCAT", province = "Punjab") {
  const subjects = BOOKS_BY_EXAM[exam] || BOOKS_BY_EXAM.MDCAT;
  const primarySubject = subjects[0] || "Biology";
  const recommendedSubject = exam === "ECAT" ? "Math • Chapter 5" : `${primarySubject} • Chapter 5`;

  return {
    stats: [
      { label: "Current exam", value: exam, valueTone: "primary", note: `${province} • ${primarySubject}` },
      { label: "Questions attempted", value: "1,240", note: "Across all practice sessions" },
      { label: "Accuracy", value: "64%", valueTone: "primary", note: "+6% this month", noteTone: "success" },
    ],
    subjects,
    recommendedSubject,
    sessions: subjects.map((subj) => BASE_SESSIONS_BY_SUBJECT[subj]).filter(Boolean),
  };
}

const defaultDashboard = getDashboardDataForExam("MDCAT", "Punjab");

export const STATS = defaultDashboard.stats;
export const SESSIONS = defaultDashboard.sessions;
