/**
 * Currency Formatting Utilities
 */

/**
 * Format number as Indonesian Rupiah
 * @param {number} amount - Amount to format
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount) => {
  if (!amount) return "Rp 0";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format number with thousand separator
 * @param {number} num - Number to format
 * @returns {string}
 */
export const formatNumber = (num) => {
  if (!num) return "0";

  return new Intl.NumberFormat("id-ID").format(num);
};

/**
 * Parse formatted currency to number
 * @param {string} currencyStr - Currency string
 * @returns {number}
 */
export const parseCurrency = (currencyStr) => {
  if (!currencyStr) return 0;

  return parseInt(currencyStr.replace(/[^0-9]/g, ""), 10);
};

export default {
  formatCurrency,
  formatNumber,
  parseCurrency,
};
