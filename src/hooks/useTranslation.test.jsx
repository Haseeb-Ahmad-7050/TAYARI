import { act, renderHook } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { LanguageProvider, useLanguage } from "../contexts/LanguageContext.jsx";
import { useTranslation } from "./useTranslation.js";

function useCombined() {
  const lang = useLanguage();
  const trans = useTranslation();
  return { ...lang, ...trans };
}

describe("useTranslation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns English translations by default", () => {
    const { result } = renderHook(() => useCombined(), { wrapper: LanguageProvider });
    expect(result.current.language).toBe("en");
    expect(result.current.t("nav.dashboard")).toBe("Dashboard");
    expect(result.current.t("practice.start")).toBe("Start Practice");
  });

  it("switches to Urdu and Roman Urdu translations", () => {
    const { result } = renderHook(() => useCombined(), { wrapper: LanguageProvider });

    act(() => result.current.setLanguage("ur"));
    expect(result.current.t("nav.dashboard")).toBe("ڈیش بورڈ");
    expect(document.documentElement.dir).toBe("rtl");

    act(() => result.current.setLanguage("ur-Latn"));
    expect(result.current.t("nav.practice")).toBe("Mashq");
    expect(document.documentElement.dir).toBe("ltr");
  });

  it("falls back to key name when key is missing", () => {
    const { result } = renderHook(() => useCombined(), { wrapper: LanguageProvider });
    expect(result.current.t("missing.translation.key")).toBe("missing.translation.key");
  });
});
