import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { AuthProvider, useAuth } from "./AuthContext.jsx";

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts unauthenticated when storage is empty", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it("logs in, persists token, and logs out", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.login("haseeb@example.com", "secret123");
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toEqual({ email: "haseeb@example.com", name: "haseeb" });
    expect(localStorage.getItem("tayari_auth_token")).toBeTruthy();

    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
    expect(localStorage.getItem("tayari_auth_token")).toBeNull();
  });

  it("rejects expired tokens on mount", async () => {
    const expiredToken = btoa(JSON.stringify({ email: "a@b.com", name: "a", exp: Date.now() - 1000 }));
    localStorage.setItem("tayari_auth_token", JSON.stringify(expiredToken));
    localStorage.setItem("tayari_auth_user", JSON.stringify({ email: "a@b.com", name: "a" }));

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.isAuthenticated).toBe(false);
    expect(localStorage.getItem("tayari_auth_token")).toBeNull();
  });
});
