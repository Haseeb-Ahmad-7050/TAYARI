import { memo } from "react";
import { SUBJECT_CONFIG } from "../../data/pastPaperQuestions.js";

export const SubjectProgress = memo(function SubjectProgress({ subject, answered, total }) {
  const config = SUBJECT_CONFIG[subject];
  const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;

  return (
    <div className="subject-progress" style={{ "--subject-color": config.color }}>
      <div className="subject-progress__header">
        <span className="subject-progress__name">{config.name}</span>
        <span className="subject-progress__count">{answered}/{total}</span>
      </div>
      <div className="subject-progress__bar">
        <div className="subject-progress__fill" style={{ width: `${percentage}%` }} />
      </div>
      <span className="subject-progress__percent">{percentage}%</span>
    </div>
  );
});