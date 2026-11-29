import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AuthProvider } from "../contexts/AuthContext.jsx";
import { LanguageProvider } from "../contexts/LanguageContext.jsx";
import SignUp from "./SignUp.jsx";

function renderSignUp(onSignedUp, onGoToSignIn) {
  return render(
    <LanguageProvider>
      <AuthProvider>
        <SignUp onSignedUp={onSignedUp} onGoToSignIn={onGoToSignIn} />
      </AuthProvider>
    </LanguageProvider>
  );
}

describe("SignUp", () => {
  let onSignedUp;
  let onGoToSignIn;

  beforeEach(() => {
    onSignedUp = vi.fn();
    onGoToSignIn = vi.fn();
    localStorage.clear();
  });

  it("renders all form fields", () => {
    renderSignUp(onSignedUp, onGoToSignIn);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^confirm password$/i)).toBeInTheDocument();
  });

  it("shows error when name is too short", async () => {
    const user = userEvent.setup();
    renderSignUp(onSignedUp, onGoToSignIn);

    await user.type(screen.getByLabelText(/full name/i), "A");
    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.type(screen.getByLabelText(/^confirm password$/i), "password123");
    fireEvent.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/full name/i);
    expect(onSignedUp).not.toHaveBeenCalled();
  });

  it("shows error when passwords don't match", async () => {
    const user = userEvent.setup();
    renderSignUp(onSignedUp, onGoToSignIn);

    await user.type(screen.getByLabelText(/full name/i), "Test User");
    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.type(screen.getByLabelText(/^confirm password$/i), "different123");
    fireEvent.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/do not match/i);
    expect(onSignedUp).not.toHaveBeenCalled();
  });

  it("shows error when terms not agreed", async () => {
    const user = userEvent.setup();
    renderSignUp(onSignedUp, onGoToSignIn);

    await user.type(screen.getByLabelText(/full name/i), "Test User");
    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.type(screen.getByLabelText(/^confirm password$/i), "password123");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/agree/i);
    expect(onSignedUp).not.toHaveBeenCalled();
  });

  it("calls onSignedUp on valid submission", async () => {
    const user = userEvent.setup();
    renderSignUp(onSignedUp, onGoToSignIn);

    await user.type(screen.getByLabelText(/full name/i), "Test User");
    await user.type(screen.getByLabelText(/^email$/i), "test@example.com");
    await user.type(screen.getByLabelText(/^password$/i), "password123");
    await user.type(screen.getByLabelText(/^confirm password$/i), "password123");
    fireEvent.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => {
      expect(onSignedUp).toHaveBeenCalledTimes(1);
    });
  });

  it("navigates to sign in on link click", async () => {
    const user = userEvent.setup();
    renderSignUp(onSignedUp, onGoToSignIn);

    await user.click(screen.getByText("Sign in"));
    expect(onGoToSignIn).toHaveBeenCalledTimes(1);
  });
});
