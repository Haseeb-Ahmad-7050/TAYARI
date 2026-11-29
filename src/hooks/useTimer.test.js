import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatTime } from "../utils/timeUtils.js";
import { useTimer } from "./useTimer.js";

vi.useFakeTimers();

describe("useTimer", () => {
  beforeEach(() => {
    vi.clearAllTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.useFakeTimers();
  });

  it("initializes with correct time", () => {
    const { result } = renderHook(() => useTimer(60, { autoStart: false }));
    expect(result.current.timeRemaining).toBe(60);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.formatted).toBe("01:00");
  });

  it("starts automatically when autoStart is true", () => {
    const { result } = renderHook(() => useTimer(60, { autoStart: true }));
    expect(result.current.isRunning).toBe(true);
  });

  it("counts down correctly", () => {
    const { result } = renderHook(() => useTimer(5, { autoStart: true }));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.timeRemaining).toBe(4);
  });

  it("calls onExpire when timer reaches zero", () => {
    const onExpire = vi.fn();
    const { result } = renderHook(() => useTimer(2, { autoStart: true, onExpire }));

    act(() => {
      vi.advanceTimersByTime(2500);
    });

    expect(onExpire).toHaveBeenCalledTimes(1);
    expect(result.current.isExpired).toBe(true);
    expect(result.current.isRunning).toBe(false);
  });
});

describe("formatTime", () => {
  it("formats seconds correctly", () => {
    expect(formatTime(0)).toBe("00:00");
    expect(formatTime(30)).toBe("00:30");
    expect(formatTime(60)).toBe("01:00");
    expect(formatTime(90)).toBe("01:30");
    expect(formatTime(3600)).toBe("01:00:00");
    expect(formatTime(3661)).toBe("01:01:01");
  });
});
