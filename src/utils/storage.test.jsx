import { describe, it, expect, beforeEach } from "vitest";
import { loadState, saveState, removeState } from "../utils/storage.js";

describe("storage utilities", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves and loads a string value", () => {
    saveState("test_key", "hello");
    expect(loadState("test_key")).toBe("hello");
  });

  it("saves and loads an object value", () => {
    const obj = { name: "Haseeb", score: 85 };
    saveState("profile", obj);
    expect(loadState("profile")).toEqual(obj);
  });

  it("returns fallback when key does not exist", () => {
    expect(loadState("nonexistent", "default")).toBe("default");
  });

  it("returns null as default fallback", () => {
    expect(loadState("nonexistent")).toBeNull();
  });

  it("removes a key", () => {
    saveState("to_remove", "value");
    removeState("to_remove");
    expect(loadState("to_remove")).toBeNull();
  });

  it("uses tayari_ prefix for keys", () => {
    saveState("prefixed", 42);
    expect(localStorage.getItem("tayari_prefixed")).toBe("42");
  });

  it("handles arrays", () => {
    const arr = [1, 2, 3];
    saveState("array", arr);
    expect(loadState("array")).toEqual([1, 2, 3]);
  });
});
