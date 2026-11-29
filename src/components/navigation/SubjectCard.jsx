import { memo } from "react";

export const SubjectCard = memo(function SubjectCard({ subject, onClick, name, icon, color }) {
  return (
    <button
      className="subject-card"
      onClick={() => onClick(subject)}
      style={{ "--subject-color": color }}
    >
      <div className="subject-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {icon}
        </svg>
      </div>
      <span className="subject-card__name">{name || subject.charAt(0).toUpperCase() + subject.slice(1)}</span>
    </button>
  );
});