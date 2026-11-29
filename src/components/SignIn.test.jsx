import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AuthProvider } from "../contexts/AuthContext.jsx";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import SignIn from "./SignIn.jsx";

function renderSignIn(onSignedIn, onGoToSignUp) {
  return render(
    <LanguageProvider>
      <AuthProvider>
        <SignIn onSignedIn={onSignedIn} onGoToSignUp={onGoToSignUp} />
      </AuthProvider>
    </LanguageProvider>
  );
}

describe("SignIn", () => {
  let onSignedIn;

  beforeEach(() => {
    onSignedIn = vi.fn();
    localStorage.clear();
  });

  it("renders email and password fields", () => {
    renderSignIn(onSignedIn);
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
  });

  it("renders the Sign In button", () => {
    renderSignIn(onSignedIn);
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
  });

  it("shows error on invalid email", async () => {
    const user = userEvent.setup();
    renderSignIn(onSignedIn);

    await user.type(screen.getByLabelText(/^email$/i), "invalid");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
    expect(onSignedIn).not.toHaveBeenCalled();
  });

  it("shows error on short password", async () => {
    const user = userEvent.setup();
    renderSignIn(onSignedIn);

    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/at least 6/i);
    expect(onSignedIn).not.toHaveBeenCalled();
  });

  it("calls onSignedIn on valid submission and stores token", async () => {
    const user = userEvent.setup();
    renderSignIn(onSignedIn);

    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(onSignedIn).toHaveBeenCalledTimes(1);
    });
    expect(localStorage.getItem("tayari_auth_token")).toBeTruthy();
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();
    renderSignIn(onSignedIn);

    const passwordInput = screen.getByLabelText(/^password$/i);
    expect(passwordInput).toHaveAttribute("type", "password");

    const toggleBtn = screen.getByLabelText(/show password/i);
    await user.click(toggleBtn);
    expect(passwordInput).toHaveAttribute("type", "text");
  });

  it("navigates to Sign Up when Create account is clicked", async () => {
    const user = userEvent.setup();
    const onGoToSignUp = vi.fn();
    renderSignIn(onSignedIn, onGoToSignUp);

    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(onGoToSignUp).toHaveBeenCalledTimes(1);
  });
});
