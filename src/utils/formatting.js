/**
 * Formatting utilities for business account demo
 */

/**
 * Formats a numeric value as USD currency
 * @param {number|string} value - Value to format
 * @returns {string} Formatted currency string
 */
export function formatCurrency(value) {
  const num = parseFloat(value);
  if (Number.isNaN(num)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

/**
 * Generates a unique demo account number
 * Format: BUS-XXXX-XXXXXX (random alphanumeric + timestamp)
 * @returns {string} Generated account number
 */
export function generateAccountNumber() {
  return `BUS-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-6)}`;
}
