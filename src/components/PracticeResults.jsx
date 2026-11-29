import { useState, useCallback } from "react";
import { useResultsCalculation } from "../hooks/useResultsCalculation.js";
import AppShell from "./AppShell.jsx";
import { ProgressBar, MasteryRow, TabButton, ReviewCard, Recommendation, ResultsHeader, ResultsStats, ResultsFooter, EmptyResults } from "./SharedUI.jsx";
import { VirtualList } from "./VirtualList.jsx";
import "./PracticeResults.css";

const SubjectRow = ({ subject, data, getAccuracy }) => {
  const accuracy = getAccuracy(subject);
  return (
    <div key={subject} className="subject-row">
      <div className="subject-info">
        <span className="subject-name">{subject}</span>
        <span className="subject-score">{data.correct}/{data.total}</span>
      </div>
      <ProgressBar value={accuracy} max={100} className="subject-bar" />
      <span className="subject-pct">{accuracy}%</span>
    </div>
  );
};

const DifficultyRow = ({ diff, data, getAccuracy }) => {
  const accuracy = getAccuracy(diff);
  return (
    <div key={diff} className="difficulty-row">
      <div className="difficulty-info">
        <span className={`difficulty-badge difficulty-${diff.toLowerCase()}`}>{diff}</span>
        <span className="difficulty-score">{data.correct}/{data.total}</span>
      </div>
      <ProgressBar value={accuracy} max={100} className="difficulty-bar" />
      <span className="difficulty-pct">{accuracy}%</span>
    </div>
  );
};

const DifficultyAnalysisItem = ({ diff, data, getAccuracy }) => {
  const pct = getAccuracy(diff);
  return (
    <div key={diff} className="difficulty-analysis-item">
      <div className="difficulty-analysis__header">
        <span className={`difficulty-badge difficulty-${diff.toLowerCase()}`}>{diff}</span>
        <span className="difficulty-analysis__pct">{pct}%</span>
      </div>
      <ProgressBar value={pct} max={100} className="difficulty-analysis__bar" />
      <span className="difficulty-analysis__detail">{data.correct} of {data.total} correct</span>
    </div>
  );
};

const SummaryTab = ({ stats, getSubjectAccuracy, getDifficultyAccuracy, onRetry, onNewSession, onGoToPerformance }) => (
  <section className="results-panel">
    <div className="summary-grid">
      <div className="summary-card">
        <h3 className="summary-card__title">Performance by Subject</h3>
        <div className="subject-list">
          {Object.entries(stats.bySubject).map(([subject, data]) => (
            <SubjectRow key={subject} subject={subject} data={data} getAccuracy={getSubjectAccuracy} />
          ))}
        </div>
      </div>
      <div className="summary-card">
        <h3 className="summary-card__title">Performance by Difficulty</h3>
        <div className="difficulty-list">
          {Object.entries(stats.byDifficulty).map(([diff, data]) => (
            <DifficultyRow key={diff} diff={diff} data={data} getAccuracy={getDifficultyAccuracy} />
          ))}
        </div>
      </div>
    </div>
    <div className="summary-actions">
      <button className="btn btn--secondary" onClick={onRetry}>Retry Session</button>
      <button className="btn btn--primary" onClick={onNewSession}>New Practice Session</button>
      <button className="btn btn--outline" onClick={onGoToPerformance}>View Performance Profile</button>
    </div>
  </section>
);

const ReviewTab = ({ results, expandedQuestion, onToggle }) => (
  <section className="results-panel">
    <VirtualList
      items={results}
      itemHeight={280}
      windowHeight={500}
      overscan={2}
      renderItem={(result, index) => (
        <ReviewCard key={result.questionId} result={result} index={index} isExpanded={expandedQuestion === index} onToggle={onToggle} />
      )}
    />
  </section>
);

const BreakdownTab = ({ stats, getSubjectAccuracy, getDifficultyAccuracy, onNewSession }) => {
  const recommendations = Object.entries(stats.bySubject)
    .filter(([, data]) => data.correct / data.total < 0.7)
    .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
    .slice(0, 3);

  const allAboveThreshold = Object.entries(stats.bySubject).every(([, data]) => data.correct / data.total >= 0.7);

  return (
    <section className="results-panel">
      <div className="breakdown-grid">
        <div className="breakdown-card">
          <h3 className="breakdown-card__title">Subject Mastery</h3>
          <div className="mastery-list">
            {Object.entries(stats.bySubject).map(([subject, data]) => (
              <MasteryRow key={subject} subject={subject} data={data} getAccuracy={getSubjectAccuracy} />
            ))}
          </div>
        </div>
        <div className="breakdown-card">
          <h3 className="breakdown-card__title">Difficulty Analysis</h3>
          <div className="difficulty-analysis">
            {Object.entries(stats.byDifficulty).map(([diff, data]) => (
              <DifficultyAnalysisItem key={diff} diff={diff} data={data} getAccuracy={getDifficultyAccuracy} />
            ))}
          </div>
        </div>
        <div className="breakdown-card breakdown-card--recommendations">
          <h3 className="breakdown-card__title">Recommendations</h3>
          <div className="recommendations">
            {recommendations.map(([subject]) => (
              <Recommendation key={subject} subject={subject} onPractice={onNewSession} />
            ))}
            {allAboveThreshold && <Recommendation isPositive />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function PracticeResults({ onNavigate, results, settings, onRetry, onNewSession }) {
  const [activeTab, setActiveTab] = useState("summary");
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const stats = useResultsCalculation(results);

  const getSubjectAccuracy = useCallback((subject) => {
    const data = stats.bySubject[subject];
    if (!data || data.total === 0) return 0;
    return Math.round((data.correct / data.total) * 100);
  }, [stats.bySubject]);

  const getDifficultyAccuracy = useCallback((diff) => {
    const data = stats.byDifficulty[diff];
    if (!data || data.total === 0) return 0;
    return Math.round((data.correct / data.total) * 100);
  }, [stats.byDifficulty]);

  const handleToggleQuestion = useCallback((index) => {
    setExpandedQuestion((prev) => (prev === index ? null : index));
  }, []);

  const handleRetry = useCallback(() => onRetry?.(), [onRetry]);
  const handleNewSession = useCallback(() => onNewSession?.(), [onNewSession]);
  const handleGoToPerformance = useCallback(() => onNavigate("Performance"), [onNavigate]);

  if (!results?.length) {
    return <EmptyResults onNewSession={handleNewSession} onNavigate={onNavigate} />;
  }

  return (
    <AppShell active="Practice" title="Practice Results" onNavigate={onNavigate}>
      <div className="practice-results">
        <ResultsHeader settings={settings} stats={stats} />
        <ResultsStats stats={stats} />

        <div className="results-tabs" role="tablist">
          <TabButton label="Summary" isActive={activeTab === "summary"} onClick={() => setActiveTab("summary")} />
          <TabButton label="Review Questions" isActive={activeTab === "review"} onClick={() => setActiveTab("review")} />
          <TabButton label="Breakdown" isActive={activeTab === "breakdown"} onClick={() => setActiveTab("breakdown")} />
        </div>

        {activeTab === "summary" && (
          <SummaryTab
            stats={stats}
            getSubjectAccuracy={getSubjectAccuracy}
            getDifficultyAccuracy={getDifficultyAccuracy}
            onRetry={handleRetry}
            onNewSession={handleNewSession}
            onGoToPerformance={handleGoToPerformance}
          />
        )}

        {activeTab === "review" && (
          <ReviewTab results={results} expandedQuestion={expandedQuestion} onToggle={handleToggleQuestion} />
        )}

        {activeTab === "breakdown" && (
          <BreakdownTab stats={stats} getSubjectAccuracy={getSubjectAccuracy} getDifficultyAccuracy={getDifficultyAccuracy} onNewSession={handleNewSession} />
        )}

        <ResultsFooter onRetry={handleRetry} onNewSession={handleNewSession} onGoToPerformance={handleGoToPerformance} />
      </div>
    </AppShell>
  );
}