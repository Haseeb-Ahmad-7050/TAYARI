import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Generic data-fetching hook.
 *
 * @param {Function} apiFn - async function that returns data
 * @param {...any} argsAndOptions - args forwarded to apiFn; an optional final plain object with `initialData` / `enabled`
 * @returns {{ data: any, loading: boolean, error: Error|null, refetch: Function }}
 */
export function useApi(apiFn, ...argsAndOptions) {
  let args = argsAndOptions;
  let options = {};

  const last = argsAndOptions[argsAndOptions.length - 1];
  if (last && typeof last === "object" && !Array.isArray(last) && ("initialData" in last || "enabled" in last)) {
    options = last;
    args = argsAndOptions.slice(0, -1);
  }

  const { initialData = null, enabled = true } = options;

  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(enabled && initialData === null);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const argsKey = JSON.stringify(args);

  const fetchData = useCallback(async () => {
    if (!enabled) return;
    if (initialData !== null) {
      setData(initialData);
    }
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn(...args);
      if (mountedRef.current) {
        setData(result);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFn, enabled, argsKey]);

  useEffect(() => {
    mountedRef.current = true;
    fetchData();
    return () => {
      mountedRef.current = false;
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
