import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import MockTest from "./MockTest.jsx";

function renderMockTest(onNavigate = vi.fn()) {
  return render(
    <LanguageProvider>
      <MockTest onNavigate={onNavigate} />
    </LanguageProvider>
  );
}

describe("MockTest", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows only Select Subjects and Review & Create steps without Configure Test", () => {
    renderMockTest();
    expect(screen.getAllByText("Select Subjects").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Review & Create")).toBeInTheDocument();
    expect(screen.queryByText("Configure Test")).not.toBeInTheDocument();
  });

  it("goes directly from Select Subjects to Review & Create on Continue", () => {
    renderMockTest();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("heading", { name: "Review & Create" })).toBeInTheDocument();
  });

  it("adapts subjects dynamically when user test is ECAT (Math instead of Biology)", () => {
    localStorage.setItem(
      "tayari_profile",
      JSON.stringify({
        fullName: "Haseeb Ahmad",
        email: "haseeb@example.com",
        exam: "ECAT",
        province: "Punjab",
        language: "English",
      })
    );

    renderMockTest();
    expect(screen.getByText("Math")).toBeInTheDocument();
    expect(screen.queryByText("Biology")).not.toBeInTheDocument();
    expect(screen.getByText("Logical Reasoning")).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
  });
});
