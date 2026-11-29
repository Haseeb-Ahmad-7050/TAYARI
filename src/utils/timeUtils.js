/**
 * Time formatting utilities
 */

/**
 * Formats seconds into HH:MM:SS or MM:SS format
 * @param {number} seconds - Total seconds to format
 * @returns {string} Formatted time string
 */
export function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return (hours > 0 ? `${String(hours).padStart(2, "0")}:` : "") +
    `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Formats seconds into a human-readable string (e.g., "2h 30m 15s")
 * @param {number} seconds - Total seconds to format
 * @returns {string} Human-readable time string
 */
export function formatTimeHuman(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);
  return parts.join(" ");
}

/**
 * Parses a time string (HH:MM:SS or MM:SS) into total seconds
 * @param {string} timeString - Time string to parse
 * @returns {number} Total seconds
 */
export function parseTime(timeString) {
  const parts = timeString.split(":").map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}