import { useState, useCallback, useEffect, memo } from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { EXAMS, PROVINCES, LANGUAGES, initialProfile, initials } from "../data/profile.js";
import { updateProfile } from "../services/api.js";
import { loadState, saveState } from "../utils/storage.js";
import AppShell from "./AppShell.jsx";
import "./Profile.css";

const PROFILE_STORAGE_KEY = "profile";

const ProfileFormRow = memo(function ProfileFormRow({ id, label, children }) {
  return (
    <div className="profile-form__row">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
});

export default memo(function Profile({ onNavigate, onLogout }) {
  const { t } = useLanguage();
  const [profile, setProfile] = useState(() => loadState(PROFILE_STORAGE_KEY, initialProfile));
  const [statusMessage, setStatusMessage] = useState("");

  const update = useCallback((field) => (e) => {
    setStatusMessage("");
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const trimmedName = profile.fullName.trim();
    const trimmedEmail = profile.email.trim();
    if (!trimmedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusMessage("Please provide a valid name and email address.");
      return;
    }
    const updated = { ...profile, fullName: trimmedName, email: trimmedEmail };
    setProfile(updated);
    saveState(PROFILE_STORAGE_KEY, updated);
    await updateProfile(updated);
    setStatusMessage("Changes saved.");
  }, [profile]);

  useEffect(() => {
    saveState(PROFILE_STORAGE_KEY, profile);
  }, [profile]);

  return (
    <AppShell active="Profile" title={t("profile.title")} onNavigate={onNavigate}>
      <section>
        <h2 className="page-intro__title">{t("profile.title")}</h2>
        <p className="page-intro__subtitle">{t("profile.subtitle")}</p>
      </section>

      <div className="card profile-summary">
        <span className="profile-summary__avatar">{initials(profile.fullName)}</span>
        <div>
          <p className="profile-summary__name">{profile.fullName}</p>
          <p className="profile-summary__meta">{t("common.student")} • {profile.exam}</p>
          <p className="profile-summary__meta">Member since 2026</p>
        </div>
      </div>

      <section>
        <h3 className="section-title">{t("profile.accountPreferences")}</h3>

        <form className="profile-form" onSubmit={handleSubmit}>
          <ProfileFormRow id="profile-full-name" label={t("profile.fullName")}>
            <input id="profile-full-name" type="text" value={profile.fullName} onChange={update("fullName")} maxLength={100} required />
          </ProfileFormRow>

          <ProfileFormRow id="profile-email" label={t("profile.email")}>
            <input id="profile-email" type="email" value={profile.email} onChange={update("email")} required />
          </ProfileFormRow>

          <ProfileFormRow id="profile-exam" label={t("profile.exam")}>
            <select id="profile-exam" value={profile.exam} onChange={update("exam")}>
              {EXAMS.map((exam) => (
                <option key={exam} value={exam}>{exam}</option>
              ))}
            </select>
          </ProfileFormRow>

          <ProfileFormRow id="profile-province" label={t("profile.province")}>
            <select id="profile-province" value={profile.province} onChange={update("province")}>
              {PROVINCES.map((province) => (
                <option key={province} value={province}>{province}</option>
              ))}
            </select>
          </ProfileFormRow>

          <ProfileFormRow id="profile-language" label={t("profile.language")}>
            <select id="profile-language" value={profile.language} onChange={update("language")}>
              {LANGUAGES.map((language) => (
                <option key={language} value={language}>{language}</option>
              ))}
            </select>
          </ProfileFormRow>

          {statusMessage && (
            <p className="profile-summary__meta" role="status">
              {statusMessage}
            </p>
          )}

          <div className="profile-form__footer">
            <a href="#change-password" onClick={(e) => { e.preventDefault(); window.alert("Change password is coming soon."); }} className="profile-form__change-password">
              {t("profile.changePassword")}
            </a>
            <div style={{ display: "flex", gap: "12px" }}>
              {onLogout && (
                <button type="button" className="btn btn--secondary" onClick={onLogout}>
                  {t("profile.signOut")}
                </button>
              )}
              <button type="submit" className="btn btn--primary profile-form__save">
                {t("profile.saveChanges")}
              </button>
            </div>
          </div>
        </form>
      </section>
    </AppShell>
  );
});
