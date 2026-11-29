import { memo } from "react";

export const Recommendation = memo(function Recommendation({ subject, isPositive, onPractice }) {
  if (isPositive) {
    return (
      <div className="recommendation recommendation--positive">
        <span className="recommendation__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <span>Great job! All subjects are above 70% accuracy.</span>
      </div>
    );
  }
  return (
    <div className="recommendation">
      <span className="recommendation__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </span>
      <div className="recommendation__content">
        <span className="recommendation__subject">{subject}</span>
        <span className="recommendation__text">Focus on this subject to improve your score</span>
      </div>
      <button className="btn btn--sm btn--primary" onClick={onPractice}>Practice</button>
    </div>
  );
});