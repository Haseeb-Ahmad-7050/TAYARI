import { memo } from "react";

export const EmptyResults = memo(function EmptyResults({ onNewSession }) {
  return (
    <div className="results-empty">
      <p>No results to display. Complete a practice session first.</p>
      <button className="btn btn--primary" onClick={onNewSession}>Start New Session</button>
    </div>
  );
});