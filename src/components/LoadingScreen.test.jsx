import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoadingScreen from "./LoadingScreen.jsx";

describe("LoadingScreen", () => {
  it("renders the TAYARI logo", () => {
    render(<LoadingScreen />);
    expect(screen.getByText("TAYARI")).toBeInTheDocument();
  });

  it("has a loading role for accessibility", () => {
    render(<LoadingScreen />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("has an accessible label", () => {
    render(<LoadingScreen />);
    expect(screen.getByLabelText(/loading tayari/i)).toBeInTheDocument();
  });
});
