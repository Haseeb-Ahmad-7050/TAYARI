import { memo, useCallback, useState } from "react";
import { ALL_SUBJECTS, SUBJECT_ICONS, SUBJECT_COLORS, STAT_ICONS } from "../constants/subjects.jsx";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import {
  STATS,
  MASTERY,
  SUBJECT_OVERVIEW,
  WEAKEST_SUBJECT,
  SUBJECT_DETAILS,
} from "../data/performance.js";
import { useApi } from "../hooks/useApi.js";
import { fetchPerformanceData } from "../services/api.js";
import AppShell from "./AppShell.jsx";
import { StatCard, SubjectCard, VerticalBarChart } from "./SharedUI.jsx";
import "./Performance.css";

const INITIAL_PERFORMANCE = {
  stats: STATS,
  mastery: MASTERY,
  subjectOverview: SUBJECT_OVERVIEW,
  weakestSubject: WEAKEST_SUBJECT,
  subjectDetails: SUBJECT_DETAILS,
};

function withStatIcons(statsList) {
  const keys = Object.keys(STAT_ICONS);
  return statsList.map((stat, idx) => ({
    ...stat,
    icon: STAT_ICONS[keys[idx]] || STAT_ICONS.accuracy,
  }));
}

const WarningIcon = () => (
  <div className="weakest__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  </div>
);

export default memo(function Performance({ onNavigate }) {
  const { t } = useLanguage();
  const { data } = useApi(fetchPerformanceData, { initialData: INITIAL_PERFORMANCE });
  const [selectedSubject, setSelectedSubject] = useState(null);

  const perfStats = data?.stats ?? STATS;
  const rawSubjectOverview = data?.subjectOverview ?? SUBJECT_OVERVIEW;
  const subjectOverview = rawSubjectOverview.map((item) => ({
    ...item,
    color: SUBJECT_COLORS[item.id] || "var(--color-primary)",
  }));
  const weakestSubject = data?.weakestSubject ?? WEAKEST_SUBJECT;
  const subjectDetails = data?.subjectDetails ?? SUBJECT_DETAILS;

  const handleDrillClick = useCallback(() => onNavigate("Practice"), [onNavigate]);
  const handleSubjectClick = useCallback((subjectId) => {
    setSelectedSubject(subjectId);
  }, []);
  const handleBackToOverview = useCallback(() => {
    setSelectedSubject(null);
  }, []);

  const activeDetail = selectedSubject ? subjectDetails[selectedSubject] : null;

  if (activeDetail) {
    const detailStats = withStatIcons(activeDetail.stats);
    return (
      <AppShell active="Performance" title={`${activeDetail.name} Performance`} onNavigate={onNavigate}>
        <section className="page-intro page-intro--with-back">
          <div>
            <button type="button" className="btn btn--secondary btn--sm perf-back-btn" onClick={handleBackToOverview}>
              ← Back to Performance
            </button>
            <h2 className="page-intro__title">{activeDetail.name} Performance</h2>
            <p className="page-intro__subtitle">Chapter-wise and topic-wise breakdown for {activeDetail.name}.</p>
          </div>
        </section>

        <section className="stats-grid" aria-label={`${activeDetail.name} metrics`}>
          {detailStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </section>

        <section className="perf-graphs-grid">
          <div className="card mastery-section" aria-labelledby="chapter-graph-title">
            <header className="section-header">
              <h3 id="chapter-graph-title" className="section-title">{t("performance.masteryByChapter")}</h3>
            </header>
            <VerticalBarChart
              data={activeDetail.chapters}
              accentColor={SUBJECT_COLORS[selectedSubject] || "var(--color-primary)"}
              ariaLabel={`${activeDetail.name} mastery by chapter`}
            />
          </div>

          <div className="card mastery-section" aria-labelledby="topic-graph-title">
            <header className="section-header">
              <h3 id="topic-graph-title" className="section-title">Mastery by topic</h3>
            </header>
            <VerticalBarChart
              data={activeDetail.topics}
              accentColor={SUBJECT_COLORS[selectedSubject] || "var(--color-primary)"}
              ariaLabel={`${activeDetail.name} mastery by topic`}
            />
          </div>
        </section>

        <section className="weakest-row weakest-row--detail">
          <div className="weakest-cards">
            <div className="card weakest">
              <WarningIcon />
              <div className="weakest__content">
                <span className="weakest__label">{t("performance.weakestChapter")}</span>
                <span className="weakest__value">{activeDetail.weakestChapter}</span>
              </div>
            </div>
            <div className="card weakest">
              <WarningIcon />
              <div className="weakest__content">
                <span className="weakest__label">{t("performance.weakestTopic")}</span>
                <span className="weakest__value">{activeDetail.weakestTopic}</span>
              </div>
            </div>
          </div>
          <button className="btn btn--primary weakest__cta" onClick={handleDrillClick}>
            {t("performance.startDrill")}
          </button>
        </section>
      </AppShell>
    );
  }

  const statsWithIcons = withStatIcons(perfStats);

  return (
    <AppShell active="Performance" title={t("performance.title")} onNavigate={onNavigate}>
      <section className="page-intro">
        <h2 className="page-intro__title">{t("performance.title")}</h2>
        <p className="page-intro__subtitle">{t("performance.subtitle")}</p>
      </section>

      <section className="stats-grid" aria-label="Key performance metrics">
        {statsWithIcons.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="subjects-section" aria-labelledby="subjects-title">
        <header className="section-header">
          <h3 id="subjects-title" className="section-title">{t("performance.subjectPerformance")}</h3>
        </header>
        <div className="subjects-grid">
          {ALL_SUBJECTS.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject.id}
              name={subject.name}
              icon={SUBJECT_ICONS[subject.id]}
              color={SUBJECT_COLORS[subject.id]}
              onClick={handleSubjectClick}
            />
          ))}
        </div>
      </section>

      <section className="card mastery-section" aria-labelledby="overall-graph-title">
        <header className="section-header">
          <h3 id="overall-graph-title" className="section-title">Overall Subject Accuracy</h3>
        </header>
        <VerticalBarChart
          data={subjectOverview}
          ariaLabel="Overall accuracy across subjects"
        />
      </section>

      <section className="weakest-row">
        <div className="card weakest">
          <WarningIcon />
          <div className="weakest__content">
            <span className="weakest__label">{t("performance.weakestSubject")}</span>
            <span className="weakest__value">{weakestSubject.summary}</span>
          </div>
        </div>
        <button className="btn btn--primary weakest__cta" onClick={handleDrillClick}>
          {t("performance.startDrill")}
        </button>
      </section>
    </AppShell>
  );
});
