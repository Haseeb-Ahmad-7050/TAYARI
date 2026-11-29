import { useMemo } from "react";
import { getFilteredQuestions, QUESTIONS_PER_SESSION } from "../data/questions.js";
import { useApi } from "../hooks/useApi.js";
import { useQuestionNavigation } from "../hooks/useQuestionNavigation.js";
import { useTimer } from "../hooks/useTimer.js";
import { fetchQuestions } from "../services/api.js";
import AppShell from "./AppShell.jsx";
import { OptionButton, NavDots, ProgressBar } from "./SharedUI.jsx";
import "./MCQPracticeSession.css";

const QuestionMeta = ({ subject, topic, difficulty = "Mixed" }) => (
  <div className="question-meta">
    <span className="question-subject">{subject}</span>
    <span className="question-topic">{topic}</span>
    <span className={`question-difficulty difficulty-${difficulty.toLowerCase()}`}>{difficulty}</span>
  </div>
);

const SessionInfo = ({ settings, totalQuestions }) => (
  <aside className="session-sidebar" aria-label="Session info">
    <div className="session-info">
      <h3 className="session-info__title">Session Info</h3>
      <dl className="session-info__list">
        <dt>Exam</dt>
        <dd>{settings?.examType || "MDCAT"}</dd>
        <dt>Subject</dt>
        <dd>{settings?.book || "All"}</dd>
        <dt>Topic</dt>
        <dd>{settings?.topic || "All topics"}</dd>
        <dt>Questions</dt>
        <dd>{totalQuestions}</dd>
        <dt>Difficulty</dt>
        <dd>{settings?.difficulty || "Mixed"}</dd>
      </dl>
    </div>
    <div className="session-progress-mini">
      <span className="session-progress-mini__label">Progress</span>
      <ProgressBar value={100} max={100} />
      <span className="session-progress-mini__text">{100}%</span>
    </div>
  </aside>
);

export default function MCQPracticeSession({ onNavigate, onComplete, onBack, settings }) {
  const queryFilters = useMemo(
    () => ({
      subject: settings?.book !== "All" ? settings?.book : undefined,
      topic: settings?.topic,
      difficulty: settings?.difficulty,
      count: settings?.questionCount || QUESTIONS_PER_SESSION,
    }),
    [settings?.book, settings?.topic, settings?.difficulty, settings?.questionCount]
  );

  const initialFiltered = useMemo(
    () => getFilteredQuestions(queryFilters),
    [queryFilters]
  );

  const { data: fetchedQuestions } = useApi(
    fetchQuestions,
    queryFilters,
    { initialData: initialFiltered }
  );

  const questions = useMemo(
    () => (fetchedQuestions || initialFiltered).map((q, i) => ({ ...q, sessionIndex: i + 1 })),
    [fetchedQuestions, initialFiltered]
  );

  const navigation = useQuestionNavigation(questions, {
    onComplete: (results) =>
      onComplete?.(
        results.map((r) => ({
          questionId: r.question.id,
          question: r.question.question,
          options: r.question.options,
          userAnswer: r.selectedAnswer,
          correctAnswer: r.correctAnswer,
          isCorrect: r.isCorrect,
          explanation: r.question.explanation,
          optionExplanations: r.question.optionExplanations,
          citation: r.question.citation,
          subject: r.question.subject,
          topic: r.question.topic,
          difficulty: r.question.difficulty || "Medium",
        }))
      ),
  });

  const { timeRemaining, formatted } = useTimer(30 * 60, {
    onExpire: () => navigation.submit(),
  });

  const { currentQuestion, currentIndex, progress, answeredCount, isSubmitted, answer, next, previous, goTo } = navigation;

  if (!currentQuestion) {
    return (
      <AppShell active="Practice" title="Practice Session" onNavigate={onNavigate}>
        <div className="card" style={{ padding: "32px", textAlign: "center" }}>
          <h2>No questions found</h2>
          <p style={{ color: "var(--color-muted)", marginBottom: "16px" }}>
            No questions matched your selected filters. Try choosing a different topic or difficulty.
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => (onBack ? onBack() : onNavigate?.("Practice"))}
          >
            Back to Practice Setup
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell active="Practice" title="Practice Session" onNavigate={onNavigate}>
      <div className="practice-session">
        <header className="session-header">
          <div className="session-progress">
            <span className="session-progress__label">
              Question {currentQuestion.sessionIndex} of {questions.length}
            </span>
            <ProgressBar value={progress} max={100} />
            <span className="session-progress__answered">{answeredCount} of {questions.length} answered</span>
          </div>
          <div
            className="session-timer"
            data-warning={timeRemaining < 60}
            role="timer"
            aria-live="polite"
            aria-label={`Time remaining: ${formatted}`}
          >
            {formatted}
          </div>
        </header>

        <div className="session-main">
          <article className="question-card">
            <QuestionMeta
              subject={currentQuestion.subject}
              topic={currentQuestion.topic}
              difficulty={currentQuestion.difficulty}
            />
            <h2 className="question-text">{currentQuestion.question}</h2>

            <div className="options-grid" role="radiogroup" aria-label="Answer options">
              {currentQuestion.options.map((option, index) => (
                <OptionButton
                  key={index}
                  index={index}
                  option={option}
                  isSelected={navigation.answers[currentIndex] === index}
                  disabled={isSubmitted}
                  onClick={answer}
                />
              ))}
            </div>

            <div className="question-navigation">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={previous}
                disabled={currentIndex === 0 || isSubmitted}
              >
                Previous
              </button>
              <NavDots
                count={questions.length}
                currentIndex={currentIndex}
                answers={navigation.answers}
                onClick={goTo}
                disabled={isSubmitted}
              />
              <button
                type="button"
                className="btn btn--primary"
                onClick={isSubmitted ? () => {} : currentIndex === questions.length - 1 ? navigation.submit : next}
                disabled={isSubmitted}
              >
                {currentIndex === questions.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </article>

          <SessionInfo settings={settings} totalQuestions={questions.length} />
        </div>
      </div>
    </AppShell>
  );
}
