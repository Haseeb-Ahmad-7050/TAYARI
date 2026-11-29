import { useState, useEffect, useRef } from "react";
import { formatTime } from "../utils/timeUtils.js";

/**
 * Countdown timer hook.
 * @param {number} initialSeconds
 * @param {{ autoStart?: boolean; onExpire?: () => void }} [options]
 */
export function useTimer(initialSeconds, { autoStart = true, onExpire } = {}) {
  const [timeRemaining, setTimeRemaining] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!isRunning || timeRemaining <= 0) return undefined;

    const endTime = Date.now() + timeRemaining * 1000;
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setTimeRemaining(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        setIsRunning(false);
        onExpireRef.current?.();
      }
    }, 250);

    return () => clearInterval(timer);
    // Only restart interval when running state toggles or timer resets
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  return {
    timeRemaining,
    isRunning,
    isExpired: timeRemaining === 0,
    formatted: formatTime(timeRemaining),
  };
}
