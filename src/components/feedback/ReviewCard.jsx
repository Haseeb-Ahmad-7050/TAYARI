import { memo } from "react";

export const ReviewCard = memo(function ReviewCard({ result, index, isExpanded, onToggle }) {
  const hasOptionExplanations = Array.isArray(result.optionExplanations) && result.optionExplanations.length > 0;
  const userAnswerIndex = result.userAnswer;
  const correctAnswerIndex = result.correctAnswer;
  const userAnswerExplanation = hasOptionExplanations ? result.optionExplanations[userAnswerIndex] : null;
  const correctAnswerExplanation = hasOptionExplanations ? result.optionExplanations[correctAnswerIndex] : null;

  return (
    <article className={`review-card ${result.isCorrect ? "review-card--correct" : "review-card--incorrect"}`}>
      <div className="review-card__header">
        <div className="review-card__meta">
          <span className="review-card__number">Question {index + 1}</span>
          <span className={`review-card__status ${result.isCorrect ? "status-correct" : "status-incorrect"}`}>
            {result.isCorrect ? "Correct" : "Incorrect"}
          </span>
          <span className={`review-card__difficulty difficulty-${result.difficulty.toLowerCase()}`}>
            {result.difficulty}
          </span>
        </div>
        <button
          className="review-card__expand"
          onClick={() => onToggle(index)}
          aria-expanded={isExpanded}
          aria-controls={`review-explanation-${index}`}
        >
          {isExpanded ? "Hide" : "Show"} Explanation
        </button>
      </div>

      <p className="review-card__question">{result.question}</p>

      <div className="review-card__answers">
        {result.userAnswer !== undefined && (
          <div className={`review-answer review-answer--user ${result.isCorrect ? "correct" : "incorrect"}`}>
            <span className="review-answer__label">Your answer:</span>
            <span className={`review-answer__text ${result.isCorrect ? "correct" : "incorrect"}`}>
              {String.fromCharCode(65 + result.userAnswer)}. {result.options?.[result.userAnswer] || "Option " + String.fromCharCode(65 + result.userAnswer)}
            </span>
          </div>
        )}
        <div className="review-answer review-answer--correct">
          <span className="review-answer__label">Correct answer:</span>
          <span className="review-answer__text correct">
            {String.fromCharCode(65 + result.correctAnswer)}. {result.options?.[result.correctAnswer] || "Option " + String.fromCharCode(65 + result.correctAnswer)}
          </span>
        </div>
      </div>

      <div id={`review-explanation-${index}`} className="review-card__explanation" hidden={!isExpanded}>
        <h4 className="review-card__explanation-title">Explanation</h4>
        <p className="review-card__explanation-text">{result.explanation}</p>

        {hasOptionExplanations && isExpanded && (
          <div className="review-card__option-explanations">
            {result.isCorrect ? (
              <div className="option-explanation-targeted">
                <h5 className="option-explanation__title">Why this answer is correct</h5>
                <div className="option-explanation option-explanation--correct">
                  <div className="option-explanation__header">
                    <span className="option-explanation__letter">{String.fromCharCode(65 + correctAnswerIndex)}</span>
                    <span className="option-explanation__text">{correctAnswerExplanation?.option || result.options?.[correctAnswerIndex]}</span>
                    <span className="option-explanation__badge correct">Correct</span>
                  </div>
                  <p className="option-explanation__reason">{correctAnswerExplanation?.explanation || result.explanation}</p>
                </div>
              </div>
            ) : (
              <div className="option-explanation-targeted">
                <h5 className="option-explanation__title">Why your answer is incorrect</h5>
                <div className="option-explanation option-explanation--incorrect">
                  <div className="option-explanation__header">
                    <span className="option-explanation__letter">{String.fromCharCode(65 + userAnswerIndex)}</span>
                    <span className="option-explanation__text">{userAnswerExplanation?.option || result.options?.[userAnswerIndex]}</span>
                    <span className="option-explanation__badge incorrect">Incorrect</span>
                  </div>
                  <p className="option-explanation__reason">{userAnswerExplanation?.explanation || "This option is not correct."}</p>
                </div>

                <h5 className="option-explanation__title">Why the correct answer is right</h5>
                <div className="option-explanation option-explanation--correct">
                  <div className="option-explanation__header">
                    <span className="option-explanation__letter">{String.fromCharCode(65 + correctAnswerIndex)}</span>
                    <span className="option-explanation__text">{correctAnswerExplanation?.option || result.options?.[correctAnswerIndex]}</span>
                    <span className="option-explanation__badge correct">Correct</span>
                  </div>
                  <p className="option-explanation__reason">{correctAnswerExplanation?.explanation || result.explanation}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {result.citation && (
          <div className="review-card__citation">
            <span className="review-card__citation-label">Source:</span>
            {typeof result.citation.url === "string" && /^https?:\/\//i.test(result.citation.url) ? (
              <a href={result.citation.url} target="_blank" rel="noopener noreferrer" className="review-card__citation-link">
                {result.citation.source} — {result.citation.chapter} ({result.citation.page})
              </a>
            ) : (
              <span className="review-card__citation-link">
                {result.citation.source} — {result.citation.chapter} ({result.citation.page})
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
});