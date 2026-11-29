import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import App from "./App.jsx";

describe("App end-to-end integration flow", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("completes splash → signin → signup → signin → dashboard → practice → results → sign out", async () => {
    render(<App />);

    // 1. Splash screen
    expect(screen.getByRole("status", { name: /loading tayari/i })).toBeInTheDocument();

    // Advance past splash timeout (1500ms)
    await act(async () => {
      vi.advanceTimersByTime(1600);
    });

    // 2. SignIn page appears first
    expect(await screen.findByRole("heading", { name: /sign in/i })).toBeInTheDocument();

    // Navigate to SignUp via "Create account"
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    // 3. SignUp page
    expect(await screen.findByRole("heading", { name: /create account/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Haseeb Ahmad" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "haseeb@example.com" } });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText(/^confirm password$/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    // 4. Transitions back to SignIn page
    expect(await screen.findByRole("heading", { name: /sign in/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "haseeb@example.com" } });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "password123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    // 5. Dashboard loads with authenticated user
    expect(await screen.findByText(/Welcome back, haseeb/i)).toBeInTheDocument();

    // 6. Navigate to Practice -> Start Practice
    fireEvent.click(screen.getByRole("button", { name: "Start Practice" }));
    expect(await screen.findByLabelText(/exam type/i)).toBeInTheDocument();

    // Start practice session
    fireEvent.click(screen.getByRole("button", { name: "Start Practice" }));
    expect(await screen.findByText(/Question 1 of 15/i)).toBeInTheDocument();

    // Complete 15 questions
    for (let i = 0; i < 14; i++) {
      const radios = screen.getAllByRole("radio");
      fireEvent.click(radios[1]);
      fireEvent.click(screen.getByRole("button", { name: "Next" }));
    }
    const lastRadios = screen.getAllByRole("radio");
    fireEvent.click(lastRadios[1]);
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));

    // 7. Results screen appears and session is persisted
    expect(await screen.findByRole("heading", { name: /session complete/i })).toBeInTheDocument();
    await waitFor(() => {
      const saved = JSON.parse(localStorage.getItem("tayari_session_history") || "[]");
      expect(saved.length).toBeGreaterThanOrEqual(1);
    });

    // 8. Navigate to Profile and Sign Out
    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    expect(await screen.findByRole("button", { name: /sign out/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));

    // Back to SignIn screen with token cleared
    expect(await screen.findByRole("heading", { name: /sign in/i })).toBeInTheDocument();
    expect(localStorage.getItem("tayari_auth_token")).toBeNull();
  }, 15000);
});
