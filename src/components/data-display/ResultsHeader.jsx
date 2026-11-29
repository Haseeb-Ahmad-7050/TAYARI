import { memo } from "react";

export const ResultsHeader = memo(function ResultsHeader({ settings, stats }) {
  const tone = stats.accuracy >= 70 ? "success" : stats.accuracy >= 50 ? "warning" : "danger";
  return (
    <header className="results-header">
      <div className="results-header__main">
        <h2 className="results-header__title">Session Complete</h2>
        <p className="results-header__subtitle">{settings?.examType} • {settings?.book} • {settings?.topic}</p>
      </div>
      <div className="results-header__score" data-tone={tone}>
        <span className="results-header__score-value">{stats.accuracy}%</span>
        <span className="results-header__score-label">Accuracy</span>
      </div>
    </header>
  );
});