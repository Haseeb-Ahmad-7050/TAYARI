import { memo } from "react";

export const ResultsFooter = memo(function ResultsFooter({ onRetry, onNewSession, onGoToPerformance }) {
  return (
    <footer className="results-footer">
      <button className="btn btn--secondary" onClick={onRetry}>Retry Session</button>
      <button className="btn btn--primary" onClick={onNewSession}>New Practice Session</button>
      <button className="btn btn--outline" onClick={onGoToPerformance}>View Performance Profile</button>
    </footer>
  );
});