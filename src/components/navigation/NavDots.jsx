import { memo } from "react";

export const NavDots = memo(function NavDots({
  count,
  currentIndex,
  answers,
  onClick,
  disabled,
  showAnswered = true,
}) {
  return (
    <div className="nav-dots" role="tablist" aria-label="Question navigation">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          className={`nav-dot ${i === currentIndex ? "nav-dot--current" : ""} ${showAnswered && answers[i] !== null && i !== currentIndex ? "nav-dot--answered" : ""}`}
          onClick={() => !disabled && onClick(i)}
          disabled={disabled}
          role="tab"
          aria-selected={i === currentIndex}
          aria-label={`Go to question ${i + 1}`}
        />
      ))}
    </div>
  );
});