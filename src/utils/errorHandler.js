/**
 * Error Handler Utilities
 * Handle network errors, timeouts, and API errors
 */

export const ERROR_MESSAGES = {
  TIMEOUT:
    "Request timeout - Backend tidak merespons. Periksa koneksi atau coba lagi.",
  NETWORK_ERROR: "Network error - Periksa koneksi internet Anda.",
  UNAUTHORIZED: "Email atau password salah.",
  FORBIDDEN: "Anda tidak memiliki akses ke resource ini.",
  NOT_FOUND: "Resource tidak ditemukan.",
  SERVER_ERROR: "Server error - Coba lagi nanti.",
  VALIDATION_ERROR: "Data tidak valid - Periksa kembali input Anda.",
  UNKNOWN_ERROR: "Terjadi error yang tidak diketahui. Coba lagi.",
};

/**
 * Handle axios error dengan timeout detection
 * @param {Error} error - Error object dari axios
 * @returns {string} Error message yang user-friendly
 */
export const handleApiError = (error) => {
  // Timeout error
  if (error.code === "ECONNABORTED") {
    return ERROR_MESSAGES.TIMEOUT;
  }

  // Network error (no response from server)
  if (!error.response) {
    if (error.message === "Network Error") {
      return ERROR_MESSAGES.NETWORK_ERROR;
    }
    return ERROR_MESSAGES.TIMEOUT;
  }

  // HTTP status codes
  const status = error.response?.status;
  const message = error.response?.data?.message;

  switch (status) {
    case 400:
      return message || ERROR_MESSAGES.VALIDATION_ERROR;
    case 401:
      return ERROR_MESSAGES.UNAUTHORIZED;
    case 403:
      return ERROR_MESSAGES.FORBIDDEN;
    case 404:
      return ERROR_MESSAGES.NOT_FOUND;
    case 500:
      return ERROR_MESSAGES.SERVER_ERROR;
    default:
      return message || ERROR_MESSAGES.UNKNOWN_ERROR;
  }
};

/**
 * Wrap async function dengan timeout
 * @param {Function} asyncFn - Async function to wrap
 * @param {number} timeoutMs - Timeout in milliseconds
 * @returns {Function} Wrapped function with timeout
 */
export const withTimeout = (asyncFn, timeoutMs = 10000) => {
  return async (...args) => {
    return Promise.race([
      asyncFn(...args),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("TIMEOUT")), timeoutMs),
      ),
    ]);
  };
};

/**
 * Retry logic untuk failed requests
 * @param {Function} fn - Function to retry
 * @param {number} maxRetries - Max number of retries
 * @param {number} delayMs - Delay between retries
 * @returns {any} Result dari function
 */
export const retryWithBackoff = async (fn, maxRetries = 3, delayMs = 1000) => {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        // Exponential backoff: 1s, 2s, 4s
        await new Promise((resolve) =>
          setTimeout(resolve, delayMs * Math.pow(2, i)),
        );
      }
    }
  }

  throw lastError;
};

export default {
  ERROR_MESSAGES,
  handleApiError,
  withTimeout,
  retryWithBackoff,
};
