import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import Profile from "./Profile.jsx";

function renderWithProviders(ui) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe("Profile", () => {
  let onNavigate;

  beforeEach(() => {
    onNavigate = vi.fn();
    localStorage.clear();
  });

  it("renders the Profile heading", () => {
    renderWithProviders(<Profile onNavigate={onNavigate} />);
    expect(screen.getAllByText(/Profile/)[0]).toBeInTheDocument();
  });

  it("renders form fields including NTS/NAT and reasoning language label", () => {
    renderWithProviders(<Profile onNavigate={onNavigate} />);
    expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Exam/i)).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "NTS/NAT" })).toBeInTheDocument();
    expect(screen.getByLabelText(/Language for correct answer reasoning/i)).toBeInTheDocument();
  });

  it("displays user initials in avatar", () => {
    renderWithProviders(<Profile onNavigate={onNavigate} />);
    expect(screen.getByText("HA")).toBeInTheDocument();
  });

  it("shows validation error on invalid email", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Profile onNavigate={onNavigate} />);

    const emailInput = screen.getByLabelText(/Email/i);
    await user.clear(emailInput);
    await user.type(emailInput, "invalid");

    const form = emailInput.closest("form");
    fireEvent.submit(form);

    expect(screen.getByRole("status")).toHaveTextContent(/valid name and email/i);
  });

  it("shows success message on valid save", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Profile onNavigate={onNavigate} />);

    await user.click(screen.getByText("Save Changes"));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Changes saved.");
    });
  });

  it("shows alert on change password click", () => {
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});
    renderWithProviders(<Profile onNavigate={onNavigate} />);

    fireEvent.click(screen.getByText("Change password"));
    expect(alertMock).toHaveBeenCalledWith("Change password is coming soon.");
    alertMock.mockRestore();
  });

  it("calls onLogout when Sign Out is clicked", () => {
    const onLogout = vi.fn();
    renderWithProviders(<Profile onNavigate={onNavigate} onLogout={onLogout} />);

    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
