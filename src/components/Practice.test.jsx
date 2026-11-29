import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import Practice from "./Practice.jsx";

function renderWithProviders(ui) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe("Practice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the Practice heading", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);
    expect(screen.getAllByText("Practice")[0]).toBeInTheDocument();
  });

  it("renders all form controls with Subject label instead of Book", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);
    expect(screen.getByLabelText(/Exam type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Province/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Subject$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Chapter/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Topic/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of questions/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Difficulty/i)).toBeInTheDocument();
  });

  it("hides Chapter and Topic when Logical Reasoning is selected", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);

    fireEvent.change(screen.getByLabelText(/^Subject$/i), {
      target: { value: "Logical Reasoning" },
    });

    expect(screen.queryByLabelText(/Chapter/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Topic/i)).not.toBeInTheDocument();
  });

  it("calls onStart with settings when Start Practice is clicked", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);

    fireEvent.click(screen.getByText("Start Practice"));

    expect(onStart).toHaveBeenCalledTimes(1);
    expect(onStart).toHaveBeenCalledWith(
      expect.objectContaining({
        examType: "MDCAT",
        province: "Punjab",
        book: "Biology",
        questionCount: 15,
        difficulty: "Mixed",
      })
    );
  });

  it("updates subject options when exam type changes", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);

    const examSelect = screen.getByLabelText(/Exam type/i);
    fireEvent.change(examSelect, { target: { value: "ECAT" } });

    const subjectSelect = screen.getByLabelText(/^Subject$/i);
    expect(subjectSelect.value).toBe("Math");
  });

  it("has default difficulty set to Mixed", () => {
    const onNavigate = vi.fn();
    const onStart = vi.fn();
    renderWithProviders(<Practice onNavigate={onNavigate} onStart={onStart} />);

    const difficultySelect = screen.getByLabelText(/Difficulty/i);
    expect(difficultySelect.value).toBe("Mixed");
  });
});
