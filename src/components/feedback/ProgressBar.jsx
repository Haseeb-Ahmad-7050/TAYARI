import { memo } from "react";

export const ProgressBar = memo(function ProgressBar({
  value,
  max = 100,
  label,
  className = "",
  ariaLabel,
}) {
  const percentage = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className={`progress-bar ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={ariaLabel}>
      {label && <span className="progress-bar__label">{label}</span>}
      <div className="progress-bar__track">
        <div className="progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
      {label && <span className="progress-bar__value">{Math.round(percentage)}%</span>}
    </div>
  );
});