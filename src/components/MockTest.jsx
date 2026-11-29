import { useState, useCallback, useMemo } from "react";
import { SUBJECT_ICONS, SUBJECT_COLORS } from "../constants/subjects.jsx";
import { MOCK_TEST_META, buildMockSession, countQuestionsForSubjects } from "../data/mockTestPaper.js";
import { BOOKS_BY_EXAM } from "../data/practice.js";
import { initialProfile } from "../data/profile.js";
import { loadState } from "../utils/storage.js";
import AppShell from "./AppShell.jsx";
import MockTestSession from "./MockTestSession.jsx";
import "./MockTest.css";

const SUBJECT_ID_BY_NAME = {
  Biology: "biology",
  Math: "math",
  Chemistry: "chemistry",
  Physics: "physics",
  English: "english",
  "Logical Reasoning": "logical",
};

const DEFAULT_DURATION_MINUTES = 180;
const DEFAULT_QUESTION_COUNT = 180;
const DEFAULT_MODE = "timed";

function getSubjectsForExam(exam) {
  const names = BOOKS_BY_EXAM[exam] || BOOKS_BY_EXAM.MDCAT;
  return names.map((name) => ({
    id: SUBJECT_ID_BY_NAME[name] || name.toLowerCase(),
    name,
  }));
}

const StepIndicator = ({ currentStep }) => {
  const steps = [
    { number: 1, label: "Select Subjects" },
    { number: 2, label: "Review & Create" },
  ];

  return (
    <div className="step-indicator">
      {steps.map((step, idx) => (
        <div key={step.number} className="step">
          <div
            className={`step__circle ${idx < currentStep - 1 ? "step__circle--completed" : idx === currentStep - 1 ? "step__circle--active" : ""}`}
          >
            {idx < currentStep - 1 ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="step__check">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              step.number
            )}
          </div>
          <span className={`step__label ${idx === currentStep - 1 ? "step__label--active" : ""}`}>
            {step.label}
          </span>
          {idx < steps.length - 1 && (
            <div className={`step__line ${idx < currentStep - 1 ? "step__line--completed" : ""}`} />
          )}
        </div>
      ))}
    </div>
  );
};

const SubjectCard = ({ subject, isSelected, onClick }) => (
  <button
    className={`subject-card ${isSelected ? "subject-card--selected" : ""}`}
    onClick={() => onClick(subject.id)}
    style={{ "--subject-color": SUBJECT_COLORS[subject.id] }}
  >
    <div className="subject-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        {SUBJECT_ICONS[subject.id]}
      </svg>
    </div>
    <span className="subject-card__name">{subject.name}</span>
  </button>
);

const Step1 = ({ subjects, selectedSubjects, examName, onSubjectToggle, onNext, canProceed }) => (
  <section className="step-content" aria-labelledby="step1-title">
    <header className="step-header">
      <h2 id="step1-title" className="step-header__title">Select Subjects</h2>
      <p className="step-header__subtitle">Choose one or more {examName} subjects for your mock test</p>
    </header>
    <div className="subject-grid" role="group" aria-label="Subject selection">
      {subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
          isSelected={selectedSubjects.has(subject.id)}
          onClick={onSubjectToggle}
        />
      ))}
    </div>
    <div className="step-actions">
      <button className="btn btn--primary" onClick={onNext} disabled={!canProceed}>
        Continue
      </button>
    </div>
  </section>
);

const Step2Review = ({ subjects, selectedSubjects, examName, availableCount, onBack, onCreate }) => (
  <section className="step-content" aria-labelledby="step2-title">
    <header className="step-header">
      <h2 id="step2-title" className="step-header__title">Review & Create</h2>
      <p className="step-header__subtitle">Confirm your selected {examName} subjects and start the mock test</p>
    </header>
    <div className="review-card card">
      <div className="review-section">
        <h3 className="review-section__title">Selected Subjects</h3>
        <div className="review-tags">
          {Array.from(selectedSubjects).map((id) => {
            const subject = subjects.find((s) => s.id === id);
            return subject && (
              <span key={id} className="review-tag" style={{ "--subject-color": SUBJECT_COLORS[subject.id] }}>
                {subject.name}
              </span>
            );
          })}
        </div>
      </div>
      <div className="review-section">
        <h3 className="review-section__title">Test Details</h3>
        <dl className="review-list">
          <div className="review-item">
            <dt className="review-item__label">Test</dt>
            <dd className="review-item__value">{examName}</dd>
          </div>
          <div className="review-item">
            <dt className="review-item__label">Duration</dt>
            <dd className="review-item__value">{DEFAULT_DURATION_MINUTES} minutes</dd>
          </div>
          <div className="review-item">
            <dt className="review-item__label">Mode</dt>
            <dd className="review-item__value">Timed Test</dd>
          </div>
          <div className="review-item">
            <dt className="review-item__label">Available</dt>
            <dd className="review-item__value">{Math.min(DEFAULT_QUESTION_COUNT, availableCount)} of {availableCount} sample questions</dd>
          </div>
        </dl>
      </div>
    </div>
    <div className="step-actions">
      <button className="btn btn--secondary" onClick={onBack}>Back</button>
      <button className="btn btn--primary" onClick={onCreate} disabled={availableCount === 0}>Start Mock Test</button>
    </div>
  </section>
);

export default function MockTest({ onNavigate }) {
  const savedProfile = loadState("profile", initialProfile);
  const userExam = savedProfile?.exam || "MDCAT";

  const mockSubjects = useMemo(() => getSubjectsForExam(userExam), [userExam]);

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSubjects, setSelectedSubjects] = useState(
    () => new Set(mockSubjects.map((subject) => subject.id))
  );
  const [session, setSession] = useState(null);

  const handleSubjectToggle = useCallback((subjectId) => {
    setSelectedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(subjectId)) {
        if (next.size > 1) next.delete(subjectId);
      } else {
        next.add(subjectId);
      }
      return next;
    });
  }, []);

  const handleNext = useCallback(() => setCurrentStep((s) => Math.min(s + 1, 2)), []);
  const handleBack = useCallback(() => setCurrentStep((s) => Math.max(s - 1, 1)), []);

  const availableCount = useMemo(
    () => countQuestionsForSubjects(selectedSubjects),
    [selectedSubjects]
  );

  const sessionMeta = useMemo(
    () => ({
      ...MOCK_TEST_META,
      testName: userExam === "MDCAT" ? MOCK_TEST_META.testName : `${userExam} Mock Test`,
    }),
    [userExam]
  );

  const handleCreate = useCallback(() => {
    const questions = buildMockSession(selectedSubjects, DEFAULT_QUESTION_COUNT);
    if (!questions.length) return;
    setSession({
      id: Date.now(),
      questions,
      duration: DEFAULT_DURATION_MINUTES,
      mode: DEFAULT_MODE,
    });
  }, [selectedSubjects]);

  const canProceed = selectedSubjects.size > 0;

  if (session) {
    return (
      <AppShell active="MockTest" title="Start Mock Test" onNavigate={onNavigate}>
        <MockTestSession
          key={session.id}
          meta={sessionMeta}
          questions={session.questions}
          durationMinutes={session.duration}
          mode={session.mode}
          onExit={() => setSession(null)}
        />
      </AppShell>
    );
  }

  return (
    <AppShell active="MockTest" title="Start Mock Test" onNavigate={onNavigate}>
      <StepIndicator currentStep={currentStep} />
      {currentStep === 1 ? (
        <Step1
          subjects={mockSubjects}
          selectedSubjects={selectedSubjects}
          examName={userExam}
          onSubjectToggle={handleSubjectToggle}
          onNext={handleNext}
          canProceed={canProceed}
        />
      ) : (
        <Step2Review
          subjects={mockSubjects}
          selectedSubjects={selectedSubjects}
          examName={userExam}
          availableCount={availableCount}
          onBack={handleBack}
          onCreate={handleCreate}
        />
      )}
    </AppShell>
  );
}
