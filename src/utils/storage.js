/**
 * Local Storage Utilities
 * Helpers for managing localStorage
 */

const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
  TENANT_ID: "tenant_id",
};

/**
 * Set item in localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 */
export const setStorageItem = (key, value) => {
  try {
    if (typeof value === "object") {
      localStorage.setItem(key, JSON.stringify(value));
    } else {
      localStorage.setItem(key, value);
    }
  } catch (error) {
    console.error(`Error setting storage item ${key}:`, error);
  }
};

/**
 * Get item from localStorage
 * @param {string} key - Storage key
 * @param {boolean} parse - Whether to parse JSON
 * @returns {any} Stored value or null
 */
export const getStorageItem = (key, parse = false) => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    return parse ? JSON.parse(item) : item;
  } catch (error) {
    console.error(`Error getting storage item ${key}:`, error);
    return null;
  }
};

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing storage item ${key}:`, error);
  }
};

/**
 * Clear all localStorage
 */
export const clearStorage = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
};

export default {
  STORAGE_KEYS,
  setStorageItem,
  getStorageItem,
  removeStorageItem,
  clearStorage,
};
