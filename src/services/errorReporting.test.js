import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  addBreadcrumb,
  captureException,
  captureMessage,
  initErrorReporting,
  setUser,
} from "./errorReporting.js";

describe("errorReporting service", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("initializes and captures exceptions in dev mode without throwing", () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    initErrorReporting({ environment: "test", version: "0.1.0" });
    setUser({ email: "test@example.com", name: "Tester" });
    addBreadcrumb("navigation", "Visited Dashboard");

    captureException(new Error("Test unique failure " + Date.now()), { page: "Dashboard" });
    expect(errSpy).toHaveBeenCalled();
  });

  it("deduplicates identical errors within the dedup window", () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const uniqueMsg = "Duplicate error " + Date.now();

    captureException(new Error(uniqueMsg));
    captureException(new Error(uniqueMsg));

    const matchingCalls = errSpy.mock.calls.filter(
      (call) => call[1] instanceof Error && call[1].message === uniqueMsg
    );
    expect(matchingCalls).toHaveLength(1);
  });

  it("logs messages at info, warning, and error levels", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    captureMessage("Hello info", "info");
    captureMessage("Hello warn", "warning");

    expect(infoSpy).toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalled();
  });
});
