import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import Performance from "./Performance.jsx";

function renderWithProviders(ui) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe("Performance", () => {
  it("renders the Performance Profile heading", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);
    expect(screen.getAllByText(/Performance Profile/)[0]).toBeInTheDocument();
  });

  it("renders general stat cards", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);
    expect(screen.getByText("1,240")).toBeInTheDocument();
    expect(screen.getByText("64%")).toBeInTheDocument();
    expect(screen.getByText("38")).toBeInTheDocument();
  });

  it("renders all subject cards including English", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);
    expect(screen.getByRole("button", { name: "Biology" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Chemistry" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Physics" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "English" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Logical Reasoning" })).toBeInTheDocument();
  });

  it("shows general performance, overall graph, and weakest subject on overview (not chapter/topic details)", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);

    expect(screen.getByRole("img", { name: /overall accuracy across subjects/i })).toBeInTheDocument();
    expect(screen.getByText("Weakest subject")).toBeInTheDocument();
    expect(screen.getByText("Physics • 46% accuracy")).toBeInTheDocument();
    expect(screen.queryByText("Mastery by chapter")).not.toBeInTheDocument();
    expect(screen.queryByText("Weakest topic")).not.toBeInTheDocument();
  });

  it("shows subject performance, chapter & topic graphs, and weakest chapter & topic when subject card clicked", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);

    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(screen.getByRole("heading", { level: 2, name: "English Performance" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /english mastery by chapter/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /english mastery by topic/i })).toBeInTheDocument();
    expect(screen.getByText("Weakest chapter")).toBeInTheDocument();
    expect(screen.getByText("Idioms & Phrases (58%)")).toBeInTheDocument();
    expect(screen.getByText("Weakest topic")).toBeInTheDocument();
    expect(screen.getByText("Sentence Correction & Parallelism (56%)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /back to performance/i }));
    expect(screen.getByText("Weakest subject")).toBeInTheDocument();
  });

  it("navigates to Practice on drill click", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Performance onNavigate={onNavigate} />);
    fireEvent.click(screen.getByText("Start Recommended Drill"));
    expect(onNavigate).toHaveBeenCalledWith("Practice");
  });
});
