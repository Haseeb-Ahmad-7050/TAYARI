import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import Dashboard from "./Dashboard.jsx";

function renderWithProviders(ui) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe("Dashboard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the welcome heading", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it("renders stat cards", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    expect(screen.getAllByText("MDCAT").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("1,240")).toBeInTheDocument();
    expect(screen.getAllByText("64%").length).toBeGreaterThanOrEqual(1);
  });

  it("renders quick action buttons", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    expect(screen.getByText("Start Practice")).toBeInTheDocument();
    expect(screen.getByText("Start Mock Test")).toBeInTheDocument();
  });

  it("navigates to Practice on Start Practice click", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    fireEvent.click(screen.getByText("Start Practice"));
    expect(onNavigate).toHaveBeenCalledWith("Practice");
  });

  it("navigates to MockTest on Start Mock Test click", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    fireEvent.click(screen.getByText("Start Mock Test"));
    expect(onNavigate).toHaveBeenCalledWith("MockTest");
  });

  it("navigates to Practice on Start Drill click", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    fireEvent.click(screen.getByText("Start Drill"));
    expect(onNavigate).toHaveBeenCalledWith("Practice");
  });

  it("renders all exam subjects including English and Logical Reasoning", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);
    expect(screen.getAllByText(/Biology/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Chemistry/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Physics/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/English/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Logical Reasoning/).length).toBeGreaterThanOrEqual(1);
  });

  it("updates subjects from Biology to Math when test changes to ECAT", () => {
    const onNavigate = vi.fn();
    renderWithProviders(<Dashboard onNavigate={onNavigate} />);

    const testSelect = screen.getByLabelText("Test");
    fireEvent.change(testSelect, { target: { value: "ECAT" } });

    expect(screen.getByText("Subjects (ECAT)")).toBeInTheDocument();
    expect(screen.getAllByText(/Math/).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole("button", { name: "Biology" })).not.toBeInTheDocument();
  });
});
