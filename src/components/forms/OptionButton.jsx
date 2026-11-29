import { memo } from "react";

export const OptionButton = memo(function OptionButton({
  index,
  option,
  isSelected,
  disabled,
  onClick,
  showResult,
  correctIndex,
}) {
  const isCorrect = showResult && index === correctIndex;
  const isIncorrect = showResult && isSelected && index !== correctIndex;

  return (
    <button
      className={`option ${isSelected ? "option--selected" : ""} ${isCorrect ? "option--correct" : ""} ${isIncorrect ? "option--incorrect" : ""}`}
      onClick={() => !showResult && onClick?.(index)}
      disabled={disabled || showResult}
      role="radio"
      aria-checked={isSelected}
      aria-label={`Option ${String.fromCharCode(65 + index)}: ${option}`}
    >
      <span className="option__marker">{String.fromCharCode(65 + index)}</span>
      <span className="option__text">{option}</span>
      {isSelected && (
        <span className="option__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
    </button>
  );
});