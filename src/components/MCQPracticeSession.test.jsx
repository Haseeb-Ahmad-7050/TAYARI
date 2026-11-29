import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AuthProvider } from "../contexts/AuthContext.jsx";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import MCQPracticeSession from "./MCQPracticeSession.jsx";

function renderSession(props) {
  return render(
    <LanguageProvider>
      <AuthProvider>
        <MCQPracticeSession {...props} />
      </AuthProvider>
    </LanguageProvider>
  );
}

describe("MCQPracticeSession", () => {
  it("filters questions according to settings and completes a session", () => {
    const onNavigate = vi.fn();
    const onComplete = vi.fn();
    const settings = {
      examType: "MDCAT",
      province: "Punjab",
      book: "Biology",
      chapter: "All chapters",
      topic: "All topics",
      questionCount: 2,
      difficulty: "Easy",
    };

    renderSession({ onNavigate, onComplete, settings });

    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();

    // Answer Q1 and advance
    const options1 = screen.getAllByRole("radio");
    fireEvent.click(options1[1]);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();

    // Answer Q2 and finish
    const options2 = screen.getAllByRole("radio");
    fireEvent.click(options2[1]);
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));

    expect(onComplete).toHaveBeenCalledTimes(1);
    const results = onComplete.mock.calls[0][0];
    expect(results).toHaveLength(2);
    expect(results[0].subject).toBe("Biology");
    expect(results[0].difficulty).toBe("Easy");
  });

  it("renders Chemistry and Logical Reasoning sessions without a blank page", () => {
    const onNavigate = vi.fn();
    const onComplete = vi.fn();
    renderSession({
      onNavigate,
      onComplete,
      settings: {
        examType: "ECAT",
        province: "Punjab",
        book: "Logical Reasoning",
        chapter: "All chapters",
        topic: "All topics",
        questionCount: 15,
        difficulty: "Mixed",
      },
    });

    expect(screen.getByText(/Question 1 of 15/i)).toBeInTheDocument();
  });
});
