import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { EXAM_TYPES, PROVINCES, BOOKS_BY_EXAM, TOPICS_BY_BOOK, CHAPTERS, QUESTION_COUNTS, DIFFICULTIES, initialSettings } from "../data/practice.js";
import { initialProfile } from "../data/profile.js";
import { loadState } from "../utils/storage.js";
import AppShell from "./AppShell.jsx";
import "./Practice.css";

function getInitialPracticeSettings() {
  const savedProfile = loadState("profile", initialProfile);
  const examType = EXAM_TYPES.includes(savedProfile?.exam) ? savedProfile.exam : initialSettings.examType;
  const province = PROVINCES.includes(savedProfile?.province) ? savedProfile.province : initialSettings.province;
  const books = BOOKS_BY_EXAM[examType] ?? [];
  const book = books[0] ?? initialSettings.book;
  const topics = TOPICS_BY_BOOK[book] ?? ["All topics"];
  return {
    ...initialSettings,
    examType,
    province,
    book,
    topic: topics[0] ?? "All topics",
  };
}

export default function Practice({ onNavigate, onStart }) {
  const { t } = useLanguage();
  const [settings, setSettings] = useState(getInitialPracticeSettings);

  const handleStart = () => {
    onStart?.(settings);
  };

  const books = BOOKS_BY_EXAM[settings.examType] ?? [];
  const topics = TOPICS_BY_BOOK[settings.book] ?? ["All topics"];
  const isLogicalReasoning = settings.book === "Logical Reasoning";

  const handleExamTypeChange = (e) => {
    const examType = e.target.value;
    const nextBooks = BOOKS_BY_EXAM[examType] ?? [];
    const book = nextBooks[0] ?? "";
    const nextTopics = TOPICS_BY_BOOK[book] ?? ["All topics"];
    setSettings({ ...settings, examType, book, chapter: "All chapters", topic: nextTopics[0] });
  };

  const handleBookChange = (e) => {
    const book = e.target.value;
    const nextTopics = TOPICS_BY_BOOK[book] ?? ["All topics"];
    setSettings({ ...settings, book, chapter: "All chapters", topic: nextTopics[0] });
  };

  const update = (field) => (e) => {
    const { value } = e.target;
    setSettings({ ...settings, [field]: field === "questionCount" ? Number(value) : value });
  };

  return (
    <AppShell active="Practice" title={t("practice.title")} onNavigate={onNavigate}>
      <section>
        <h2 className="page-intro__title">{t("practice.title")}</h2>
        <p className="page-intro__subtitle">{t("practice.subtitle")}</p>
      </section>

      <div className="card practice-form">
        <div className="practice-form__row">
          <label htmlFor="practice-exam-type">{t("practice.examType")}</label>
          <select id="practice-exam-type" value={settings.examType} onChange={handleExamTypeChange}>
            {EXAM_TYPES.map((examType) => (
              <option key={examType} value={examType}>
                {examType}
              </option>
            ))}
          </select>
        </div>

        <div className="practice-form__row">
          <label htmlFor="practice-province">{t("practice.province")}</label>
          <select id="practice-province" value={settings.province} onChange={update("province")}>
            {PROVINCES.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>

        <div className="practice-form__row">
          <label htmlFor="practice-book">{t("practice.book")}</label>
          <select id="practice-book" value={settings.book} onChange={handleBookChange}>
            {books.map((book) => (
              <option key={book} value={book}>
                {book}
              </option>
            ))}
          </select>
        </div>

        {!isLogicalReasoning && (
          <>
            <div className="practice-form__row">
              <label htmlFor="practice-chapter">{t("practice.chapter")}</label>
              <select id="practice-chapter" value={settings.chapter} onChange={update("chapter")}>
                {CHAPTERS.map((chapter) => (
                  <option key={chapter} value={chapter}>
                    {chapter}
                  </option>
                ))}
              </select>
            </div>

            <div className="practice-form__row">
              <label htmlFor="practice-topic">{t("practice.topic")}</label>
              <select id="practice-topic" value={settings.topic} onChange={update("topic")}>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="practice-form__row">
          <label htmlFor="practice-question-count">{t("practice.questionCount")}</label>
          <select id="practice-question-count" value={settings.questionCount} onChange={update("questionCount")}>
            {QUESTION_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count} questions
              </option>
            ))}
          </select>
        </div>

        <div className="practice-form__row">
          <label htmlFor="practice-difficulty">{t("practice.difficulty")}</label>
          <select id="practice-difficulty" value={settings.difficulty} onChange={update("difficulty")}>
            {DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn--primary practice-form__start" onClick={handleStart}>
          {t("practice.start")}
        </button>
      </div>
    </AppShell>
  );
}
