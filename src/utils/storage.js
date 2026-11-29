/**
 * Helpers for persisting state in localStorage.
 * Every read/write is wrapped in try/catch so the app never
 * crashes when storage is unavailable (private browsing, full quota, etc.).
 */

const PREFIX = "tayari_";

/**
 * Load a value from localStorage.
 * @param {string} key
 * @param {*} fallback - value returned when the key is missing or unreadable
 * @returns {*}
 */
export function loadState(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Save a value to localStorage.
 * @param {string} key
 * @param {*} value - must be JSON-serialisable
 */
export function saveState(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // quota exceeded or private browsing — silently ignore
  }
}

/**
 * Remove a key from localStorage.
 * @param {string} key
 */
export function removeState(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
}
