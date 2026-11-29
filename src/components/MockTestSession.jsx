import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SUBJECT_COLORS } from "../constants/subjects.jsx";
import { formatTime } from "../utils/timeUtils.js";
import "./MockTestSession.css";

const LETTERS = ["A", "B", "C", "D"];

function useCountdown(totalSeconds, enabled, onExpire) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setRemaining(totalSeconds);
  }, [totalSeconds]);

  useEffect(() => {
    if (!enabled || totalSeconds <= 0) return undefined;
    const end = Date.now() + totalSeconds * 1000;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        clearInterval(timer);
        onExpireRef.current?.();
      }
    }, 250);
    return () => clearInterval(timer);
  }, [enabled, totalSeconds]);

  return remaining;
}

function statusOf(index, currentIndex, answers, marked, visited) {
  const answered = answers[index] !== null;
  const isMarked = marked.has(index);
  if (index === currentIndex) return "current";
  if (answered && isMarked) return "answered-marked";
  if (answered) return "answered";
  if (isMarked) return "marked";
  if (visited.has(index)) return "visited";
  return "unseen";
}

export default function MockTestSession({ meta, questions, durationMinutes, mode, onExit }) {
  const isTimed = mode === "timed";
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => null));
  const [marked, setMarked] = useState(() => new Set());
  const [visited, setVisited] = useState(() => new Set([0]));
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const startedAt = useRef(Date.now());
  const headingRef = useRef(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const finishedRef = useRef(false);

  const question = questions[index];
  const subjectColor = SUBJECT_COLORS[question?.subjectId] || "var(--color-primary)";

  const finish = useCallback((reason) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const finalAnswers = answersRef.current;
    const perSubject = {};
    let correct = 0;
    questions.forEach((item, itemIndex) => {
      const selected = finalAnswers[itemIndex];
      const isCorrect = selected === item.correctAnswer;
      if (isCorrect) correct += 1;
      if (!perSubject[item.subjectId]) {
        perSubject[item.subjectId] = {
          name: item.subject,
          color: SUBJECT_COLORS[item.subjectId] || "var(--color-primary)",
          correct: 0,
          attempted: 0,
          total: 0,
        };
      }
      const bucket = perSubject[item.subjectId];
      bucket.total += 1;
      if (selected !== null) bucket.attempted += 1;
      if (isCorrect) bucket.correct += 1;
    });
    const attempted = finalAnswers.filter((value) => value !== null).length;
    setConfirming(false);
    setResult({
      answers: finalAnswers,
      correct,
      attempted,
      total: questions.length,
      accuracy: questions.length ? Math.round((correct / questions.length) * 100) : 0,
      perSubject,
      reason,
      elapsedSeconds: Math.max(1, Math.round((Date.now() - startedAt.current) / 1000)),
    });
    setReviewIndex(0);
  }, [questions]);

  const remaining = useCountdown(durationMinutes * 60, isTimed && !result, () => finish("time"));

  useEffect(() => {
    headingRef.current?.focus();
  }, [index, result, reviewIndex]);

  const goTo = useCallback((nextIndex) => {
    if (nextIndex < 0 || nextIndex >= questions.length) return;
    setIndex(nextIndex);
    setVisited((prev) => {
      if (prev.has(nextIndex)) return prev;
      const next = new Set(prev);
      next.add(nextIndex);
      return next;
    });
  }, [questions.length]);

  const selectOption = useCallback((optionIndex) => {
    if (result) return;
    if (!isTimed && answers[index] !== null) return;
    setAnswers((prev) => {
      const next = prev.slice();
      next[index] = optionIndex;
      return next;
    });
  }, [answers, index, isTimed, result]);

  const clearResponse = useCallback(() => {
    if (!isTimed || result) return;
    setAnswers((prev) => {
      const next = prev.slice();
      next[index] = null;
      return next;
    });
  }, [index, isTimed, result]);

  const toggleMark = useCallback(() => {
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, [index]);

  useEffect(() => {
    if (result || confirming) return undefined;
    const onKey = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (/^[1-4]$/.test(event.key) || /^[a-d]$/i.test(event.key)) {
        const optionIndex = /^[1-4]$/.test(event.key)
          ? Number(event.key) - 1
          : event.key.toUpperCase().charCodeAt(0) - 65;
        selectOption(optionIndex);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirming, goTo, index, result, selectOption]);

  const sections = useMemo(() => {
    const groups = [];
    questions.forEach((item, itemIndex) => {
      const last = groups[groups.length - 1];
      if (!last || last.subjectId !== item.subjectId) {
        groups.push({ subjectId: item.subjectId, name: item.subject, items: [] });
      }
      groups[groups.length - 1].items.push(itemIndex);
    });
    return groups;
  }, [questions]);

  const answeredCount = answers.filter((value) => value !== null).length;
  const showPracticeResult = !isTimed && answers[index] !== null;
  const lowTime = isTimed && !result && remaining > 0 && remaining <= 5 * 60;

  if (result) {
    return (
      <ResultsView
        meta={meta}
        questions={questions}
        result={result}
        reviewIndex={reviewIndex}
        onReview={setReviewIndex}
        onExit={onExit}
        headingRef={headingRef}
      />
    );
  }

  return (
    <div className="exam">
      <header className="exam-bar">
        <div className="exam-bar__identity">
          <p className="exam-bar__kicker">Live mock test · Paper {meta.paperId}</p>
          <h2 className="exam-bar__title">{meta.testName}</h2>
        </div>
        <div className="exam-bar__stats">
          <span className="exam-chip">{isTimed ? "Timed" : "Practice"}</span>
          <span className="exam-chip">{meta.negativeMarking ? "Negative marking" : "No negative marking"}</span>
          {isTimed ? (
            <span className={`exam-timer${lowTime ? " exam-timer--low" : ""}`} role="timer" aria-live="polite">
              {formatTime(remaining)}
            </span>
          ) : (
            <span className="exam-chip">Untimed</span>
          )}
        </div>
      </header>

      <div className="exam-layout">
        <section className="exam-question" style={{ "--subject-color": subjectColor }} aria-labelledby="exam-question-heading">
          <div className="exam-question__meta">
            <span className="exam-subject">{question.subject}</span>
            <span className="exam-progress-label">
              Question {index + 1} of {questions.length}
            </span>
          </div>
          <div className="exam-progress" aria-hidden="true">
            <span style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
          <h3 id="exam-question-heading" className="exam-question__text" tabIndex={-1} ref={headingRef}>
            {question.question}
          </h3>
          <div className="exam-options" role="radiogroup" aria-label="Answer options">
            {question.options.map((option, optionIndex) => {
              const selected = answers[index] === optionIndex;
              const correct = showPracticeResult && optionIndex === question.correctAnswer;
              const wrong = showPracticeResult && selected && optionIndex !== question.correctAnswer;
              return (
                <button
                  key={optionIndex}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`exam-option${selected ? " exam-option--selected" : ""}${correct ? " exam-option--correct" : ""}${wrong ? " exam-option--wrong" : ""}`}
                  onClick={() => selectOption(optionIndex)}
                  disabled={showPracticeResult}
                >
                  <span className="exam-option__letter">{LETTERS[optionIndex]}</span>
                  <span className="exam-option__text">{option}</span>
                </button>
              );
            })}
          </div>
          {showPracticeResult && (
            <p className={`exam-feedback${answers[index] === question.correctAnswer ? " exam-feedback--correct" : " exam-feedback--wrong"}`} role="status">
              {answers[index] === question.correctAnswer
                ? "Correct."
                : `Incorrect. The right option is ${LETTERS[question.correctAnswer]}.`}
            </p>
          )}
          <div className="exam-actions">
            <button type="button" className="exam-btn exam-btn--ghost" onClick={() => goTo(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <button type="button" className="exam-btn exam-btn--ghost" onClick={clearResponse} disabled={!isTimed || answers[index] === null}>
              Clear
            </button>
            <button
              type="button"
              className={`exam-btn exam-btn--ghost${marked.has(index) ? " exam-btn--marked" : ""}`}
              onClick={toggleMark}
            >
              {marked.has(index) ? "Unmark" : "Mark for review"}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => (index === questions.length - 1 ? setConfirming(true) : goTo(index + 1))}
            >
              {index === questions.length - 1 ? "Submit" : "Save & Next"}
            </button>
          </div>
        </section>

        <aside className="exam-palette" aria-label="Question palette">
          <div className="exam-palette__head">
            <h3>Question palette</h3>
            <p>{answeredCount} answered · {questions.length - answeredCount} left</p>
          </div>
          <div className="exam-palette__scroll">
            {sections.map((section) => (
              <div key={section.subjectId} className="exam-section">
                <p className="exam-section__name" style={{ color: SUBJECT_COLORS[section.subjectId] }}>
                  {section.name}
                </p>
                <div className="exam-grid">
                  {section.items.map((itemIndex) => (
                    <button
                      key={itemIndex}
                      type="button"
                      className={`exam-cell exam-cell--${statusOf(itemIndex, index, answers, marked, visited)}`}
                      onClick={() => goTo(itemIndex)}
                      aria-label={`Question ${itemIndex + 1}, ${statusOf(itemIndex, index, answers, marked, visited)}`}
                      aria-current={itemIndex === index ? "true" : undefined}
                    >
                      {itemIndex + 1}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <ul className="exam-legend">
            <li><i className="exam-cell exam-cell--answered" /> Answered</li>
            <li><i className="exam-cell exam-cell--visited" /> Seen</li>
            <li><i className="exam-cell exam-cell--marked" /> Review</li>
            <li><i className="exam-cell exam-cell--unseen" /> Not seen</li>
          </ul>
          <button type="button" className="btn exam-submit" onClick={() => setConfirming(true)}>
            Submit test
          </button>
        </aside>
      </div>

      {confirming && (
        <div className="exam-modal" role="dialog" aria-modal="true" aria-labelledby="exam-submit-title">
          <div className="exam-modal__card">
            <h3 id="exam-submit-title">Submit this test?</h3>
            <p>
              {answeredCount} of {questions.length} questions are answered.
              {marked.size > 0 ? ` ${marked.size} ${marked.size === 1 ? "is" : "are"} marked for review.` : ""}
              {" "}You will see your score after submitting.
            </p>
            <div className="exam-modal__actions">
              <button type="button" className="exam-btn exam-btn--ghost" onClick={() => setConfirming(false)}>
                Keep working
              </button>
              <button type="button" className="btn" onClick={() => finish("submit")}>
                Submit now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultsView({ meta, questions, result, reviewIndex, onReview, onExit, headingRef }) {
  const question = questions[reviewIndex];
  const selected = result.answers[reviewIndex];
  const subjectColor = SUBJECT_COLORS[question.subjectId] || "var(--color-primary)";
  const subjects = Object.values(result.perSubject);

  return (
    <div className="exam-results">
      <header className="exam-results__hero">
        <div>
          <p className="exam-bar__kicker">{meta.testName}</p>
          <h2>Test submitted</h2>
          <p className="exam-results__note">
            {result.reason === "time" ? "Time ran out and the paper was submitted." : "Your responses are locked in."}
            {" "}Time used: {formatTime(result.elapsedSeconds)}.
          </p>
        </div>
        <div className="exam-score" style={{ "--score-color": result.accuracy >= 60 ? "var(--color-success)" : "var(--color-warning)" }}>
          <strong>{result.accuracy}%</strong>
          <span>{result.correct} / {result.total} correct</span>
          <span>{result.attempted} attempted</span>
        </div>
      </header>

      <section className="exam-subjects" aria-label="Subject scores">
        {subjects.map((subject) => {
          const percent = subject.total ? Math.round((subject.correct / subject.total) * 100) : 0;
          return (
            <article key={subject.name} className="exam-subject-card">
              <div className="exam-subject-card__row">
                <span style={{ color: subject.color }}>{subject.name}</span>
                <strong>{subject.correct}/{subject.total}</strong>
              </div>
              <div className="exam-progress" aria-hidden="true">
                <span style={{ width: `${percent}%`, background: subject.color }} />
              </div>
            </article>
          );
        })}
      </section>

      <section className="exam-review" style={{ "--subject-color": subjectColor }} aria-labelledby="exam-review-heading">
        <div className="exam-question__meta">
          <span className="exam-subject">{question.subject}</span>
          <span className="exam-progress-label">Review {reviewIndex + 1} of {questions.length}</span>
        </div>
        <h3 id="exam-review-heading" tabIndex={-1} ref={headingRef} className="exam-question__text">
          {question.question}
        </h3>
        <div className="exam-options">
          {question.options.map((option, optionIndex) => {
            const isSelected = selected === optionIndex;
            const isCorrect = optionIndex === question.correctAnswer;
            return (
              <div
                key={optionIndex}
                className={`exam-option exam-option--static${isCorrect ? " exam-option--correct" : ""}${isSelected && !isCorrect ? " exam-option--wrong" : ""}`}
              >
                <span className="exam-option__letter">{LETTERS[optionIndex]}</span>
                <span className="exam-option__text">{option}</span>
                {isCorrect && <span className="exam-option__tag">Correct</span>}
                {isSelected && !isCorrect && <span className="exam-option__tag">Your answer</span>}
                {isSelected && isCorrect && <span className="exam-option__tag">Your answer</span>}
              </div>
            );
          })}
        </div>
        {selected === null && <p className="exam-feedback">You left this question unanswered.</p>}
        <div className="exam-actions">
          <button type="button" className="exam-btn exam-btn--ghost" onClick={() => onReview(reviewIndex - 1)} disabled={reviewIndex === 0}>
            Previous
          </button>
          <button type="button" className="exam-btn exam-btn--ghost" onClick={onExit}>
            Back to setup
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onReview(reviewIndex + 1)}
            disabled={reviewIndex === questions.length - 1}
          >
            Next question
          </button>
        </div>
      </section>
    </div>
  );
}
