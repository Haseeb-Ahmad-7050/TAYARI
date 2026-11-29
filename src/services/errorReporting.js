/**
 * Lightweight error monitoring service for TAYARI.
 *
 * In development: logs everything to the console.
 * In production: batches errors and sends them to a configurable endpoint
 * (set VITE_ERROR_ENDPOINT in env).
 */

const IS_PROD = typeof import.meta !== "undefined" && import.meta.env?.PROD;
const MAX_BREADCRUMBS = 20;
const DEDUP_WINDOW_MS = 60_000;

let _config = { endpoint: "", environment: "development", version: "0.1.0" };
let _user = null;
const _breadcrumbs = [];
const _recentErrors = new Map(); // message → timestamp

/**
 * Initialise the error reporter.
 * @param {{ endpoint?: string, environment?: string, version?: string }} config
 */
export function initErrorReporting(config = {}) {
  _config = {
    ..._config,
    ...config,
    endpoint: config.endpoint || (typeof import.meta !== "undefined" && import.meta.env?.VITE_ERROR_ENDPOINT) || "",
  };

  if (typeof window !== "undefined") {
    window.addEventListener("error", (event) => {
      captureException(event.error || new Error(event.message), {
        source: "window.onerror",
        filename: event.filename,
        lineno: event.lineno,
      });
    });

    window.addEventListener("unhandledrejection", (event) => {
      const error = event.reason instanceof Error ? event.reason : new Error(String(event.reason));
      captureException(error, { source: "unhandledrejection" });
    });
  }
}

/**
 * Set the current user context.
 * @param {{ email?: string, name?: string, id?: string } | null} userData
 */
export function setUser(userData) {
  _user = userData;
}

/**
 * Add a breadcrumb (user action trail).
 * @param {string} category
 * @param {string} message
 * @param {object} [data]
 */
export function addBreadcrumb(category, message, data = {}) {
  _breadcrumbs.push({ category, message, data, timestamp: new Date().toISOString() });
  if (_breadcrumbs.length > MAX_BREADCRUMBS) _breadcrumbs.shift();
}

/**
 * Capture and report an exception.
 * @param {Error} error
 * @param {object} [context]
 */
export function captureException(error, context = {}) {
  if (!error) return;

  const key = error.message || String(error);
  const now = Date.now();

  // Deduplicate
  if (_recentErrors.has(key) && now - _recentErrors.get(key) < DEDUP_WINDOW_MS) {
    return;
  }
  _recentErrors.set(key, now);

  const payload = _buildPayload("error", key, error.stack, context);

  if (!IS_PROD) {
    console.error("[ErrorReporting]", error, context);
    return;
  }

  _send(payload);
}

/**
 * Capture and report a message.
 * @param {string} message
 * @param {"info"|"warning"|"error"} [level]
 * @param {object} [context]
 */
export function captureMessage(message, level = "info", context = {}) {
  const payload = _buildPayload(level, message, null, context);

  if (!IS_PROD) {
    const fn = level === "error" ? console.error : level === "warning" ? console.warn : console.info;
    fn("[ErrorReporting]", message, context);
    return;
  }

  _send(payload);
}

// ── internal ──────────────────────────────────────────────────────────

function _buildPayload(level, message, stack, context) {
  return {
    level,
    message,
    stack: stack || null,
    context,
    user: _user,
    breadcrumbs: [..._breadcrumbs],
    timestamp: new Date().toISOString(),
    url: typeof window !== "undefined" ? window.location.href : "",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    environment: _config.environment,
    version: _config.version,
  };
}

function _send(payload) {
  if (!_config.endpoint) return;
  try {
    fetch(_config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // silently fail — we don't want error reporting to cause errors
    });
  } catch {
    // ignore
  }
}
