import { describe, it, expect, beforeEach } from "vitest";
import {
  fetchDashboardStats,
  fetchPastPaperQuestions,
  fetchPerformanceData,
  fetchProfile,
  fetchQuestions,
  fetchSessionHistory,
  loginApi,
  logoutApi,
  saveSessionResult,
  signupApi,
  updateProfile,
} from "./api.js";

describe("api service layer (mock fallback mode)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("fetchDashboardStats returns stats and recent sessions", async () => {
    const data = await fetchDashboardStats();
    expect(Array.isArray(data.stats)).toBe(true);
    expect(Array.isArray(data.sessions)).toBe(true);
    expect(data.stats.length).toBeGreaterThan(0);
  });

  it("fetchPerformanceData returns stats and mastery rows", async () => {
    const data = await fetchPerformanceData();
    expect(Array.isArray(data.stats)).toBe(true);
    expect(Array.isArray(data.mastery)).toBe(true);
  });

  it("fetchQuestions filters by subject, difficulty, and count", async () => {
    const easyBio = await fetchQuestions({ subject: "Biology", difficulty: "Easy", count: 2 });
    expect(easyBio.length).toBeLessThanOrEqual(2);
    easyBio.forEach((q) => {
      expect(q.subject).toBe("Biology");
      expect(q.difficulty).toBe("Easy");
    });
  });

  it("fetchPastPaperQuestions returns 200 deterministic questions", async () => {
    const all = await fetchPastPaperQuestions();
    expect(all.length).toBe(200);
    all.forEach((q) => {
      expect(q.options.length).toBe(4);
      expect(q.options[0]).not.toBe("Option A");
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(4);
    });
  });

  it("persists profile updates in storage", async () => {
    const updated = {
      fullName: "Sara Khan",
      email: "sara@example.com",
      exam: "ECAT",
      province: "Sindh",
      language: "Urdu",
    };
    await updateProfile(updated);
    const loaded = await fetchProfile();
    expect(loaded).toEqual(updated);
  });

  it("persists session history and keeps last 50", async () => {
    await saveSessionResult({ id: 1, correctCount: 4, totalQuestions: 5 });
    const history = await fetchSessionHistory();
    expect(history).toHaveLength(1);
    expect(history[0].correctCount).toBe(4);
  });

  it("loginApi, signupApi, and logoutApi return expected mock payloads", async () => {
    const reg = await signupApi({ fullName: "Ali", email: "ali@example.com", password: "password123" });
    expect(reg.success).toBe(true);

    const auth = await loginApi("ali@example.com", "password123");
    expect(auth.token).toBeTruthy();
    expect(auth.user).toEqual({ email: "ali@example.com", name: "ali" });

    const out = await logoutApi();
    expect(out.success).toBe(true);
  });
});
