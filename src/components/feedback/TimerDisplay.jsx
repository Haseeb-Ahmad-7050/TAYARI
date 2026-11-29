import { memo } from "react";
import { formatTime } from "../../utils/timeUtils.js";

export const TimerDisplay = memo(function TimerDisplay({
  timeRemaining,
  isRunning,
  isWarning,
}) {
  const formatted = formatTime(timeRemaining);

  return (
    <div className={`timer ${isWarning ? "timer--warning" : ""} ${!isRunning ? "timer--paused" : ""}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="timer__icon">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
      <span className="timer__display">{formatted}</span>
    </div>
  );
});