/**
 * Validation schema for business account form
 * Defines all validation rules and error messages
 */

const VALIDATION_RULES = {
  companyName: {
    validate: (value) => value.trim().length > 0,
    errorMessage: 'Company name is required',
  },
  taxId: {
    validate: (value) => /^\d{2}-\d{7}$/.test(value.trim()),
    errorMessage: 'Use format XX-XXXXXXX (EIN)',
  },
  contactEmail: {
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    errorMessage: 'Enter a valid email',
  },
  initialDeposit: {
    validate: (value) => {
      const deposit = parseFloat(value);
      if (value === '' || Number.isNaN(deposit) || deposit < 0) {
        return false;
      }
      if (deposit < 500) {
        return false;
      }
      return true;
    },
    errorMessage: (value) => {
      const deposit = parseFloat(value);
      if (value === '' || Number.isNaN(deposit) || deposit < 0) {
        return 'Enter a valid amount (0 or more)';
      }
      return 'Minimum opening deposit is $500';
    },
  },
};

/**
 * Validates form data against the schema
 * @param {Object} form - Form data to validate
 * @returns {Object} Object with field names as keys and error messages as values
 */
export function validateForm(form) {
  const errors = {};

  Object.entries(VALIDATION_RULES).forEach(([field, rule]) => {
    const isValid = rule.validate(form[field]);
    if (!isValid) {
      errors[field] =
        typeof rule.errorMessage === 'function'
          ? rule.errorMessage(form[field])
          : rule.errorMessage;
    }
  });

  return errors;
}

/**
 * Validates a single field
 * @param {string} field - Field name to validate
 * @param {string} value - Field value to validate
 * @returns {string|undefined} Error message if invalid, undefined if valid
 */
export function validateField(field, value) {
  const rule = VALIDATION_RULES[field];
  if (!rule) return undefined;

  const isValid = rule.validate(value);
  if (!isValid) {
    return typeof rule.errorMessage === 'function'
      ? rule.errorMessage(value)
      : rule.errorMessage;
  }
  return undefined;
}
