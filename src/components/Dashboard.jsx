import { memo, useCallback, useMemo, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { getDashboardDataForExam } from "../data/dashboard.js";
import { EXAMS, initialProfile } from "../data/profile.js";
import { useApi } from "../hooks/useApi.js";
import { fetchDashboardStats } from "../services/api.js";
import { loadState, saveState } from "../utils/storage.js";
import AppShell from "./AppShell.jsx";
import "./Dashboard.css";

const StatCard = memo(function StatCard({ stat }) {
  return (
    <div className="card stat-card">
      <span className="stat-card__label">{stat.label}</span>
      <span className={"stat-card__value" + (stat.valueTone ? " tone-" + stat.valueTone : "")}>
        {stat.value}
      </span>
      <span className={"stat-card__note" + (stat.noteTone ? " tone-" + stat.noteTone : "")}>
        {stat.note}
      </span>
    </div>
  );
});

const RecentRow = memo(function RecentRow({ session }) {
  return (
    <div className="recent__row">
      <span className="recent__subject">{session.subject}</span>
      <span className="recent__progress">{session.progress}</span>
      <span className={"recent__score tone-" + session.scoreTone}>{session.score}</span>
      <span className="recent__status">{session.status}</span>
    </div>
  );
});

export default memo(function Dashboard({ onNavigate }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const savedProfile = loadState("profile", initialProfile);
  const [selectedExam, setSelectedExam] = useState(
    () => (EXAMS.includes(savedProfile?.exam) ? savedProfile.exam : "MDCAT")
  );
  const province = savedProfile?.province || "Punjab";

  const examData = useMemo(
    () => getDashboardDataForExam(selectedExam, province),
    [selectedExam, province]
  );

  const { data } = useApi(fetchDashboardStats, selectedExam, province, {
    initialData: examData,
  });

  const stats = data?.stats ?? examData.stats;
  const sessions = data?.sessions ?? examData.sessions;
  const subjects = data?.subjects ?? examData.subjects;
  const recommendedSubject = data?.recommendedSubject ?? examData.recommendedSubject;

  const handleExamChange = useCallback((e) => {
    const nextExam = e.target.value;
    setSelectedExam(nextExam);
    const current = loadState("profile", initialProfile);
    saveState("profile", { ...current, exam: nextExam });
  }, []);

  const handlePracticeClick = useCallback(() => onNavigate("Practice"), [onNavigate]);
  const handleMockTestClick = useCallback(() => onNavigate("MockTest"), [onNavigate]);

  return (
    <AppShell active="Dashboard" title={t("nav.dashboard")} onNavigate={onNavigate}>
      <section className="dashboard-header">
        <div>
          <h2 className="page-intro__title">
            {t("dashboard.welcome")}, {user?.name || "Haseeb"}
          </h2>
          <p className="page-intro__subtitle">{t("dashboard.subtitle")}</p>
        </div>
        <div className="dashboard-exam-picker">
          <label htmlFor="dashboard-exam-select">Test</label>
          <select
            id="dashboard-exam-select"
            value={selectedExam}
            onChange={handleExamChange}
          >
            {EXAMS.map((exam) => (
              <option key={exam} value={exam}>
                {exam}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="stats">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="dashboard-subjects" aria-label="Test subjects">
        <h3 className="section-title">Subjects ({selectedExam})</h3>
        <div className="dashboard-subjects__list">
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              className="dashboard-subject-chip"
              onClick={handlePracticeClick}
            >
              {subject}
            </button>
          ))}
        </div>
      </section>

      <section className="actions-row">
        <div className="quick-actions">
          <h3 className="section-title">{t("dashboard.quickActions")}</h3>
          <div className="quick-actions__buttons">
            <button className="btn btn--primary" onClick={handlePracticeClick}>
              {t("dashboard.startPractice")}
            </button>
            <button className="btn btn--primary" onClick={handleMockTestClick}>
              {t("dashboard.startMockTest")}
            </button>
          </div>
        </div>

        <div className="card recommended">
          <h3 className="recommended__title">{t("dashboard.recommendedForYou")}</h3>
          <p className="recommended__subject">{recommendedSubject}</p>
          <p className="recommended__desc">15-item drill based on recent attempts</p>
          <button className="btn btn--primary btn--sm" onClick={handlePracticeClick}>
            {t("dashboard.startDrill")}
          </button>
        </div>
      </section>

      <section className="recent">
        <h3 className="section-title">{t("dashboard.recentSessions")}</h3>
        <div className="card recent__table">
          {sessions.map((session) => (
            <RecentRow key={session.subject} session={session} />
          ))}
        </div>
      </section>
    </AppShell>
  );
});
