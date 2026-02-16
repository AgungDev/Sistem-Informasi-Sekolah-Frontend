/**
 * Form Validation Utilities
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - { valid: boolean, rules: {} }
 */
export const validatePassword = (password) => {
  const rules = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*]/.test(password),
  };

  const valid = Object.values(rules).every((rule) => rule);

  return { valid, rules };
};

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @returns {boolean}
 */
export const validateRequired = (value) => {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return value != null;
};

/**
 * Validate form data
 * @param {object} data - Form data
 * @param {object} schema - Validation schema
 * @returns {object} - { valid: boolean, errors: {} }
 */
export const validateForm = (data, schema) => {
  const errors = {};

  Object.keys(schema).forEach((field) => {
    const rule = schema[field];
    const value = data[field];

    if (rule.required && !validateRequired(value)) {
      errors[field] = `${field} is required`;
    }

    if (field === "email" && value && !validateEmail(value)) {
      errors[field] = "Invalid email format";
    }

    if (field === "password" && value) {
      const validation = validatePassword(value);
      if (!validation.valid) {
        errors[field] = "Password does not meet requirements";
      }
    }

    if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = `${field} must be at least ${rule.minLength} characters`;
    }

    if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = `${field} must not exceed ${rule.maxLength} characters`;
    }
  });

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  validateEmail,
  validatePassword,
  validateRequired,
  validateForm,
};
