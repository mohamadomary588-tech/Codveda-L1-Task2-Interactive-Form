//% Pure Validation Rules For The Registration Form (no DOM Access tho) :)

const NAME_ALLOWED = /^[\p{L}\s'.-]+$/u;
const HAS_LETTER = /\p{L}/u;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED = /^\+?[\d\s()-]+$/;

//% ---Full Name Validator ---
export function validateFullName(rawValue = "") {
  const value = rawValue.trim();

  if (!value) {
    return { valid: false, message: "Full name is required." };
  }

  if (value.length < 2) {
    return {
      valid: false,
      message: "Full name must be at least 2 characters.",
    };
  }

  if (!HAS_LETTER.test(value) || !NAME_ALLOWED.test(value)) {
    return {
      valid: false,
      message: "Use letters, spaces, hyphens, or apostrophes only.",
    };
  }

  return { valid: true, message: "" };
}
//% --- Email Validator ---
export function validateEmail(rawValue = "") {
  const value = rawValue.trim();

  if (!value) {
    return { valid: false, message: "Email address is required." };
  }

  if (value.includes("..") || !EMAIL_FORMAT.test(value)) {
    return {
      valid: false,
      message: "Enter a valid email address (e.g., name@example.com).",
    };
  }

  return { valid: true, message: "" };
}

//% --- Phone Validator ---
export function validatePhone(rawValue = "") {
  const value = rawValue.trim();

  if (!value) {
    return { valid: false, message: "Phone number is required." };
  }

  if (!PHONE_ALLOWED.test(value)) {
    return {
      valid: false,
      message: "Use digits, spaces, dashes, parentheses, or a leading + only.",
    };
  }

  const digitsOnly = value.replace(/\D/g, "");

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return {
      valid: false,
      message: "Phone number must contain between 7 and 15 digits.",
    };
  }

  return { valid: true, message: "" };
}

//% ---Password Strength Evaluator ---
export function evaluatePasswordStrength(rawValue = "") {
  const rules = {
    length: rawValue.length >= 8,
    uppercase: /[A-Z]/.test(rawValue),
    lowercase: /[a-z]/.test(rawValue),
    number: /\d/.test(rawValue),
    symbol: /[^A-Za-z0-9\s]/.test(rawValue),
  };

  if (rawValue.length === 0) {
    return { rules, score: 0, tier: "idle", label: "Not Entered" };
  }

  let score = 0;
  if (rules.length) score += 1;
  if (rules.uppercase) score += 1;
  if (rules.lowercase) score += 1;
  if (rules.number) score += 1;
  if (rules.symbol) score += 1;

  if (!rules.length || score <= 2) {
    return { rules, score, tier: "weak", label: "Weak" };
  }

  if (score < 5) {
    return { rules, score, tier: "fair", label: "Fair" };
  }

  return { rules, score, tier: "strong", label: "Strong" };
}

//% --- Password Validator ---
export function validatePassword(rawValue = "") {
  const strength = evaluatePasswordStrength(rawValue);

  if (rawValue.length === 0) {
    return { valid: false, message: "Password is required.", strength };
  }

  if (!strength.rules.length) {
    return {
      valid: false,
      message: "Password must be at least 8 characters.",
      strength,
    };
  }

  if (!strength.rules.uppercase) {
    return {
      valid: false,
      message: "Add at least one uppercase letter (A-Z).",
      strength,
    };
  }

  if (!strength.rules.lowercase) {
    return {
      valid: false,
      message: "Add at least one lowercase letter (a-z).",
      strength,
    };
  }

  if (!strength.rules.number) {
    return {
      valid: false,
      message: "Add at least one number (0-9).",
      strength,
    };
  }

  if (!strength.rules.symbol) {
    return {
      valid: false,
      message: "Add at least one special character (e.g., !@#$).",
      strength,
    };
  }

  return { valid: true, message: "", strength };
}

export const FIELD_VALIDATORS = {
  fullName: validateFullName,
  email: validateEmail,
  phone: validatePhone,
  password: validatePassword,
};
