import { useMemo, useCallback, useState } from "react";
import { FULL_TEST_QUESTIONS, SUBJECT_CONFIG } from "../data/pastPaperQuestions.js";
import { useApi } from "../hooks/useApi.js";
import { useQuestionNavigation } from "../hooks/useQuestionNavigation.js";
import { useResultsCalculation } from "../hooks/useResultsCalculation.js";
import { useTimer } from "../hooks/useTimer.js";
import { fetchPastPaperQuestions } from "../services/api.js";
import { sanitizeHtml } from "../utils/sanitize.js";
import AppShell from "./AppShell.jsx";
import { OptionButton, NavDots, ProgressBar, TimerDisplay, SubjectProgress } from "./SharedUI.jsx";
import "./PastPaperTest.css";

const QuestionCard = ({ question, questionIndex, totalQuestions, selectedAnswer, answers, onAnswerSelect, onGoTo, onPrevious, showExplanation, isLast, subjectColor }) => {
  const progress = ((questionIndex + 1) / totalQuestions) * 100;
  const correctIndex = question.correctAnswer;
  const isAnswered = selectedAnswer !== null;

  // Sanitize explanation content to prevent XSS
  const safeExplanation = useMemo(() => sanitizeHtml(question.explanation), [question.explanation]);

  return (
    <div className="question-card" style={{ "--subject-color": subjectColor }}>
      <div className="question-card__header">
        <div className="question-progress">
          <ProgressBar value={progress} max={100} label={`Question ${questionIndex + 1} of ${totalQuestions}`} />
        </div>
        <span className="question-subject">{SUBJECT_CONFIG[question.subject].name}</span>
      </div>

      <div className="question-card__content">
        <p className="question-text">{question.question}</p>

        <div className="options" role="radiogroup" aria-label="Answer options">
          {question.options.map((option, idx) => (
            <OptionButton
              key={idx}
              index={idx}
              option={option}
              isSelected={selectedAnswer === idx}
              disabled={false}
              onClick={onAnswerSelect}
              showResult={showExplanation}
              correctIndex={correctIndex}
            />
          ))}
        </div>

        {showExplanation && isAnswered && (
          <div className="explanation">
            <div className="explanation__header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span>Explanation</span>
            </div>
            <p className="explanation__text">
              {safeExplanation}
              {selectedAnswer === correctIndex ? " ✓ Correct!" : ` ✗ Correct answer: ${String.fromCharCode(65 + correctIndex)}`}
            </p>
          </div>
        )}
      </div>

      <div className="question-card__actions">
        <button className="btn btn--secondary" onClick={onPrevious} disabled={questionIndex === 0}>
          Previous
        </button>
        <NavDots count={totalQuestions} currentIndex={questionIndex} answers={answers} onClick={onGoTo} disabled={showExplanation} />
        <button className="btn btn--primary" onClick={() => onGoTo(isLast ? "submit" : questionIndex + 1)}>
          {isLast ? "Submit Test" : "Next"}
        </button>
      </div>
    </div>
  );
};

const ResultsScreen = ({ results, onRestart, onDownload }) => {
  const { correct, total, accuracy, subjectStats } = useResultsCalculation(results, {
    subjectKey: "subject",
    subjectConfig: SUBJECT_CONFIG,
  });

  const timeTaken = results[total - 1]?.timestamp - results[0]?.timestamp || 0;

  return (
    <div className="results-screen">
      <div className="results-header">
        <h2>Test Complete!</h2>
        <p>UHS MDCAT 2025 Past Paper - Results</p>
      </div>

      <div className="results-summary">
        <div className="results-score" style={{ "--score-color": accuracy >= 60 ? "#268c59" : "#bf7d1a" }}>
          <div className="results-score__circle">
            <span className="results-score__value">{accuracy}%</span>
          </div>
          <p className="results-score__label">{correct} of {total} correct</p>
        </div>
        <div className="results-meta">
          <div className="results-meta__item">
            <span className="results-meta__value">{Math.floor(timeTaken / 60000)} min</span>
            <span className="results-meta__label">Time Taken</span>
          </div>
          <div className="results-meta__item">
            <span className="results-meta__value">{accuracy >= 60 ? "Pass" : "Improve"}</span>
            <span className="results-meta__label">Status</span>
          </div>
        </div>
      </div>

      <div className="results-subjects">
        <h3>Subject-wise Performance</h3>
        <div className="results-subjects__grid">
          {Object.entries(subjectStats).map(([subject, stats]) => (
            <div key={subject} className="results-subject" style={{ "--subject-color": stats.color }}>
              <div className="results-subject__header">
                <span className="results-subject__name">{stats.name}</span>
                <span className="results-subject__score">{stats.percentage}%</span>
              </div>
              <ProgressBar value={stats.percentage} max={100} />
              <p className="results-subject__detail">{stats.correct}/{stats.total} correct</p>
            </div>
          ))}
        </div>
      </div>

      <div className="results-review">
        <h3>Review Answers</h3>
        <div className="results-review__list">
          {results.map((result, idx) => (
            <div key={idx} className={`review-item ${result.isCorrect ? "review-item--correct" : "review-item--incorrect"}`}>
              <div className="review-item__header">
                <span className="review-item__number">Q{idx + 1}</span>
                <span className="review-item__subject" style={{ "--subject-color": SUBJECT_CONFIG[result.question.subject].color }}>
                  {SUBJECT_CONFIG[result.question.subject].name}
                </span>
                <span className={`review-item__status ${result.isCorrect ? "review-item__status--correct" : "review-item__status--incorrect"}`}>
                  {result.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                </span>
              </div>
              <p className="review-item__question">{result.question.question}</p>
              <div className="review-item__answers">
                <span className={`review-item__answer ${result.selectedAnswer === result.question.correctAnswer ? "review-item__answer--correct" : ""}`}>
                  Your answer: {result.selectedAnswer !== null ? String.fromCharCode(65 + result.selectedAnswer) : "Not answered"}
                </span>
                {!result.isCorrect && (
                  <span className="review-item__answer review-item__answer--correct">
                    Correct: {String.fromCharCode(65 + result.question.correctAnswer)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="results-actions">
        <button className="btn btn--secondary" onClick={onDownload}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Results
        </button>
        <button className="btn btn--primary" onClick={onRestart}>
          Retake Test
        </button>
      </div>
    </div>
  );
};

export default function PastPaperTest({ onNavigate }) {
  const { data: questions } = useApi(fetchPastPaperQuestions, {
    initialData: FULL_TEST_QUESTIONS,
  });

  const navigation = useQuestionNavigation(questions, {
    onComplete: (results) => setResults(results),
  });

  const { timeRemaining, isRunning, pause, resume } = useTimer(3 * 60 * 60, {
    autoStart: true,
    onExpire: () => navigation.submit(),
  });

  const [showExplanation, setShowExplanation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  const { currentQuestion, currentIndex, answeredCount, isLast, answer, goTo, previous, submit, restart } = navigation;

  const subjectColor = SUBJECT_CONFIG[currentQuestion?.subject || "biology"].color;

  const subjectProgress = useMemo(() => {
    return Object.keys(SUBJECT_CONFIG).map((subject) => {
      const subjectQuestions = questions.filter((q) => q.subject === subject);
      const subjectAnswered = subjectQuestions.filter((q) => {
        const globalIndex = questions.indexOf(q);
        return globalIndex >= 0 && navigation.answers[globalIndex] !== null;
      }).length;
      return { subject, answered: subjectAnswered, total: subjectQuestions.length };
    });
  }, [navigation.answers, questions]);

  // Compute results data at top level (not inside useMemo) to follow Rules of Hooks
  const resultsCalculation = useResultsCalculation(results, {
    subjectKey: "subject",
    subjectConfig: SUBJECT_CONFIG,
  });

  // Pre-compute results data for download
  const resultsData = useMemo(() => {
    if (!results) return null;
    const { correct, total, accuracy, subjectStats } = resultsCalculation;
    const timeTaken = results[total - 1]?.timestamp - results[0]?.timestamp || 0;
    return { correct, total, accuracy, subjectStats, timeTaken };
  }, [results, resultsCalculation]);

  const handleDownload = useCallback(() => {
    if (!results || !resultsData) return;
    const { correct, total, accuracy, subjectStats } = resultsData;
    const content = generateResultsPDF(results, subjectStats, accuracy, total, correct);
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `UHS-MDCAT-2025-Results-${new Date().toISOString().split("T")[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [results, resultsData]);

  const handleSubmit = useCallback(() => {
    setIsSubmitted(true);
    submit();
  }, [submit]);

  if (isSubmitted && results) {
    return (
      <AppShell active="PastPaper" title="Test Results" onNavigate={onNavigate}>
        <ResultsScreen results={results} onRestart={restart} onDownload={handleDownload} />
      </AppShell>
    );
  }

  return (
    <AppShell active="PastPaper" title="UHS MDCAT 2025 Past Paper" onNavigate={onNavigate}>
      <div className="test-header">
        <div className="test-header__left">
          <TimerDisplay timeRemaining={timeRemaining} isRunning={isRunning} isWarning={timeRemaining < 15 * 60} />
          <div className="subject-progress-list">
            {subjectProgress.map(({ subject, answered, total }) => (
              <SubjectProgress key={subject} subject={subject} answered={answered} total={total} />
            ))}
          </div>
        </div>
        <div className="test-header__right">
          <button className="btn btn--secondary btn--sm" onClick={() => setShowExplanation(!showExplanation)}>
            {showExplanation ? "Hide" : "Show"} Explanation
          </button>
          <button className="btn btn--outline btn--sm" onClick={isRunning ? pause : resume}>
            {isRunning ? "Pause" : "Resume"}
          </button>
        </div>
      </div>

      <div className="test-content">
        <QuestionCard
          question={currentQuestion}
          questionIndex={currentIndex}
          totalQuestions={questions.length}
          selectedAnswer={navigation.answers[currentIndex]}
          answers={navigation.answers}
          onAnswerSelect={answer}
          onGoTo={goTo}
          onPrevious={previous}
          showExplanation={showExplanation}
          isLast={isLast}
          subjectColor={subjectColor}
        />
      </div>

      <div className="test-footer">
        <div className="test-footer__progress">{answeredCount}/{questions.length} answered</div>
        <div className="test-footer__actions">
          <button className="btn btn--secondary" onClick={handleSubmit}>
            Submit Test
          </button>
        </div>
      </div>
    </AppShell>
  );
}

function generateResultsPDF(results, subjectStats, accuracy, total, correct) {
  const date = new Date().toLocaleDateString();
  let content = `UHS MDCAT 2025 Past Paper - Results\n`;
  content += `=====================================\n\n`;
  content += `Date: ${date}\n`;
  content += `Total Questions: ${total}\n`;
  content += `Correct Answers: ${correct}\n`;
  content += `Score: ${accuracy}%\n\n`;
  content += `Subject-wise Breakdown:\n`;
  content += `------------------------\n`;
  Object.values(subjectStats).forEach((stats) => {
    content += `${stats.name}: ${stats.correct}/${stats.total} (${stats.percentage}%)\n`;
  });
  content += `\nDetailed Review:\n`;
  content += `----------------\n`;
  results.forEach((result, idx) => {
    const config = SUBJECT_CONFIG[result.question.subject];
    content += `\nQ${idx + 1} [${config.name}]\n`;
    content += `${result.question.question}\n`;
    content += `Your Answer: ${result.selectedAnswer !== null ? String.fromCharCode(65 + result.selectedAnswer) : "Not answered"}\n`;
    content += `Correct Answer: ${String.fromCharCode(65 + result.correctAnswer)}\n`;
    content += `Status: ${result.isCorrect ? "CORRECT" : "INCORRECT"}\n`;
    content += `Explanation: ${result.question.explanation}\n`;
  });
  return content;
}