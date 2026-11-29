/**
 * API service layer for TAYARI.
 *
 * When VITE_API_BASE_URL is set the helpers make real HTTP calls;
 * otherwise they return the same static data the app already ships with,
 * wrapped in a small delay so the call-sites already handle async loading.
 */

import { getDashboardDataForExam } from "../data/dashboard.js";
import { ALL_QUESTIONS } from "../data/pastPaperQuestions.js";
import {
  STATS as PERF_STATS,
  MASTERY,
  SUBJECT_OVERVIEW,
  WEAKEST_SUBJECT,
  SUBJECT_DETAILS,
} from "../data/performance.js";
import { initialProfile } from "../data/profile.js";
import { getFilteredQuestions } from "../data/questions.js";
import { loadState, saveState } from "../utils/storage.js";

// ── helpers ──────────────────────────────────────────────────────────

const BASE = import.meta.env.VITE_API_BASE_URL || "";

function delay(ms = 80) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Generic fetch wrapper.  Injects the auth token when available.
 */
export async function apiFetch(path, options = {}) {
  const token = loadState("auth_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeout || 15000);

  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`API ${res.status}: ${body}`);
    }
    return res.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

// ── mock-or-real wrappers ────────────────────────────────────────────

function mock(data) {
  return delay().then(() => structuredClone(data));
}

// ── Dashboard ────────────────────────────────────────────────────────

export function fetchDashboardStats(exam = "MDCAT", province = "Punjab") {
  if (BASE) return apiFetch(`/api/dashboard?exam=${encodeURIComponent(exam)}`);
  return mock(getDashboardDataForExam(exam, province));
}

// ── Performance ──────────────────────────────────────────────────────

export function fetchPerformanceData() {
  if (BASE) return apiFetch("/api/performance");
  return mock({
    stats: PERF_STATS,
    mastery: MASTERY,
    subjectOverview: SUBJECT_OVERVIEW,
    weakestSubject: WEAKEST_SUBJECT,
    subjectDetails: SUBJECT_DETAILS,
  });
}

// ── Questions ────────────────────────────────────────────────────────

export function fetchQuestions(filters = {}) {
  if (BASE) {
    const qs = new URLSearchParams(filters).toString();
    return apiFetch(`/api/questions?${qs}`);
  }

  return mock(getFilteredQuestions(filters));
}

export function fetchPastPaperQuestions() {
  if (BASE) return apiFetch("/api/past-papers/questions");
  return mock(ALL_QUESTIONS);
}

// ── Profile ──────────────────────────────────────────────────────────

export function fetchProfile() {
  if (BASE) return apiFetch("/api/profile");
  return mock(loadState("profile", initialProfile));
}

export function updateProfile(data) {
  if (BASE) return apiFetch("/api/profile", { method: "PUT", body: JSON.stringify(data) });
  saveState("profile", data);
  return mock(data);
}

// ── Session history ──────────────────────────────────────────────────

export function fetchSessionHistory() {
  if (BASE) return apiFetch("/api/sessions");
  return mock(loadState("session_history", []));
}

export function saveSessionResult(result) {
  if (BASE) return apiFetch("/api/sessions", { method: "POST", body: JSON.stringify(result) });
  const history = loadState("session_history", []);
  history.push(result);
  saveState("session_history", history.slice(-50));
  return mock(result);
}

// ── Auth ─────────────────────────────────────────────────────────────

export async function loginApi(email, password) {
  if (BASE) return apiFetch("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  await delay(200);
  const token = btoa(JSON.stringify({ email, name: email.split("@")[0], exp: Date.now() + 86400000 }));
  return { token, user: { email, name: email.split("@")[0] } };
}

export async function signupApi(data) {
  if (BASE) return apiFetch("/api/auth/signup", { method: "POST", body: JSON.stringify(data) });
  await delay(200);
  return { success: true, message: "Account created" };
}

export async function logoutApi() {
  if (BASE) return apiFetch("/api/auth/logout", { method: "POST" });
  await delay(50);
  return { success: true };
}
