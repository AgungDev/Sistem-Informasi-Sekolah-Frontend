/**
 * Date & Time Utilities
 */

/**
 * Format date to Indonesian format
 * @param {Date|string} date - Date to format
 * @returns {string} - Formatted date string
 */
export const formatDateIndonesian = (date) => {
  if (!date) return "-";

  const d = new Date(date);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return d.toLocaleDateString("id-ID", options);
};

/**
 * Format date & time
 * @param {Date|string} date - Date to format
 * @returns {string}
 */
export const formatDateTime = (date) => {
  if (!date) return "-";

  const d = new Date(date);
  return d.toLocaleString("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

/**
 * Format time only
 * @param {Date|string} date - Date to format
 * @returns {string} - HH:mm:ss
 */
export const formatTime = (date) => {
  if (!date) return "-";

  const d = new Date(date);
  return d.toLocaleTimeString("id-ID");
};

/**
 * Get relative time (e.g., "2 hours ago")
 * @param {Date|string} date - Date to compare
 * @returns {string}
 */
export const getRelativeTime = (date) => {
  if (!date) return "-";

  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return "just now";
  } else if (diffMins < 60) {
    return `${diffMins} minute(s) ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour(s) ago`;
  } else if (diffDays < 30) {
    return `${diffDays} day(s) ago`;
  } else {
    return formatDateIndonesian(date);
  }
};

export default {
  formatDateIndonesian,
  formatDateTime,
  formatTime,
  getRelativeTime,
};
