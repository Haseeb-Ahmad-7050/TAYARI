import { memo } from "react";

export const MasteryRow = memo(function MasteryRow({ row, className = "" }) {
  return (
    <div className={`mastery__row ${className}`}>
      <span className="mastery__label">{row.chapter}</span>
      <div className="mastery__track" role="progressbar" aria-valuenow={row.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${row.chapter} mastery ${row.pct}%`}>
        <div className="mastery__fill" style={{ width: row.pct + "%" }} />
      </div>
      <span className="mastery__pct">{row.pct}%</span>
    </div>
  );
});