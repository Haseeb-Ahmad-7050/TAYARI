import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import AppShell from "./AppShell.jsx";

function renderWithProviders(ui) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe("AppShell", () => {
  let onNavigate;

  beforeEach(() => {
    onNavigate = vi.fn();
    localStorage.clear();
  });

  it("renders the brand name", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    expect(screen.getByText("TAYARI")).toBeInTheDocument();
  });

  it("renders the topbar title", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Dashboard");
  });

  it("renders all navigation items", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    expect(screen.getByText("Practice")).toBeInTheDocument();
    expect(screen.getByText("Mock Tests")).toBeInTheDocument();
    expect(screen.getByText("Performance")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("highlights the active nav item", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    const dashboardLinks = screen.getAllByText("Dashboard");
    const navButton = dashboardLinks.find((el) => el.tagName === "BUTTON");
    expect(navButton).toHaveAttribute("aria-current", "page");
  });

  it("renders children content", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Test Content</div>
      </AppShell>
    );
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("does not render sidebar or topbar language switcher badges", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    expect(screen.queryByText("Roman Urdu")).not.toBeInTheDocument();
    expect(screen.queryByText("اردو")).not.toBeInTheDocument();
    expect(screen.queryByText("EN")).not.toBeInTheDocument();
  });

  it("navigates when nav button is clicked", () => {
    renderWithProviders(
      <AppShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>
    );
    fireEvent.click(screen.getByText("Performance"));
    expect(onNavigate).toHaveBeenCalledWith("Performance");
  });
});
