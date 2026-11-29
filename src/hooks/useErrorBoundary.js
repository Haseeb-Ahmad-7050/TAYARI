import { useState, useCallback } from "react";
import { captureException } from "../services/errorReporting.js";

/**
 * Hook that wraps async operations in error handling.
 * Automatically reports errors to the error monitoring service.
 *
 * @returns {{ execute: (fn: Function) => Promise<any>, error: Error|null, loading: boolean, clearError: Function }}
 */
export function useErrorBoundary() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const clearError = useCallback(() => setError(null), []);

  const execute = useCallback(async (fn) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      setError(err);
      captureException(err, { source: "useErrorBoundary" });
      return undefined;
    } finally {
      setLoading(false);
    }
  }, []);

  return { execute, error, loading, clearError };
}
