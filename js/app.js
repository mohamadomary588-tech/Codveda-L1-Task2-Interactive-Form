//% Here we are going to Pull the pure validation map and password strength evaluator from validators.js

import { FIELD_VALIDATORS, evaluatePasswordStrength } from "./validators.js";

const FIELD_ORDER = ["fullName", "email", "phone", "password"];

//% --- 1. The DOM References ---

const form = document.getElementById("registration-form");
const confirmationPanel = document.getElementById("confirmation-panel");
const confirmationTitle = document.getElementById("confirmation-title");
const resetFormBtn = document.getElementById("reset-form-btn");

const summaryName = document.getElementById("summary-name");
const summaryEmail = document.getElementById("summary-email");
const summaryPhone = document.getElementById("summary-phone");

const passwordStrengthEl = document.getElementById("password-strength");
const strengthLabelEl = document.getElementById("strength-label");
const passwordRuleItems = Array.from(
  document.querySelectorAll("#password-rules li[data-rule]"),
);
const togglePasswordBtn = document.getElementById("toggle-password");
const fields = {
  fullName: {
    container: document.querySelector('.field[data-field="fullName"]'),
    input: document.getElementById("full-name"),
    error: document.getElementById("full-name-error"),
  },
  email: {
    container: document.querySelector('.field[data-field="email"]'),
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
  },
  phone: {
    container: document.querySelector('.field[data-field="phone"]'),
    input: document.getElementById("phone"),
    error: document.getElementById("phone-error"),
  },
  password: {
    container: document.querySelector('.field[data-field="password"]'),
    input: document.getElementById("password"),
    error: document.getElementById("password-error"),
  },
};

//% --- 2. Interaction State ---

const touched = {
  fullName: false,
  email: false,
  phone: false,
  password: false,
};

//% --- 3. UI Rendering Helpers ---

function renderPasswordStrength(strength) {
  passwordStrengthEl.dataset.strength = strength.tier;
  strengthLabelEl.textContent = strength.label;

  for (const item of passwordRuleItems) {
    const ruleName = item.dataset.rule;
    item.dataset.met = String(Boolean(strength.rules[ruleName]));
  }
}

function renderFieldResult(fieldName, result) {
  const { container, input, error } = fields[fieldName];

  container.dataset.state = result.valid ? "valid" : "invalid";
  input.setAttribute("aria-invalid", String(!result.valid));
  error.textContent = result.valid ? "" : result.message;

  if (fieldName === "password" && result.strength) {
    renderPasswordStrength(result.strength);
  }
}

function validateField(fieldName) {
  const { input } = fields[fieldName];
  const validator = FIELD_VALIDATORS[fieldName];
  const result = validator(input.value);

  renderFieldResult(fieldName, result);
  return result.valid;
}

function setPasswordVisibility(isVisible) {
  fields.password.input.type = isVisible ? "text" : "password";
  togglePasswordBtn.textContent = isVisible ? "Hide" : "Show";
  togglePasswordBtn.setAttribute("aria-pressed", String(isVisible));
  togglePasswordBtn.setAttribute(
    "aria-label",
    isVisible ? "Hide password" : "Show password",
  );
}

function resetAllFields() {
  form.reset();
  setPasswordVisibility(false);
  renderPasswordStrength(evaluatePasswordStrength(""));

  for (const fieldName of FIELD_ORDER) {
    touched[fieldName] = false;
    const { container, input, error } = fields[fieldName];
    delete container.dataset.state;
    delete container.dataset.focused;
    input.setAttribute("aria-invalid", "false");
    error.textContent = "";
  }
}

function showConfirmation() {
  summaryName.textContent = fields.fullName.input.value.trim();
  summaryEmail.textContent = fields.email.input.value.trim();
  summaryPhone.textContent = fields.phone.input.value.trim();

  fields.password.input.value = "";
  setPasswordVisibility(false);

  form.hidden = true;
  confirmationPanel.hidden = false;

  confirmationTitle.tabIndex = -1;
  confirmationTitle.focus();
}

//% --- 4. Event Wiring ---

function wireFieldEvents() {
  for (const fieldName of FIELD_ORDER) {
    const { container, input } = fields[fieldName];

    input.addEventListener("focus", () => {
      container.dataset.focused = "true";
    });

    input.addEventListener("blur", (event) => {
      delete container.dataset.focused;

      if (
        fieldName === "password" &&
        event.relatedTarget === togglePasswordBtn
      ) {
        return;
      }

      touched[fieldName] = true;
      validateField(fieldName);
    });

    input.addEventListener("input", () => {
      if (fieldName === "password") {
        renderPasswordStrength(evaluatePasswordStrength(input.value));
      }

      if (touched[fieldName]) {
        validateField(fieldName);
      }
    });
  }
}

togglePasswordBtn.addEventListener("click", () => {
  const isCurrentlyHidden = fields.password.input.type === "password";
  setPasswordVisibility(isCurrentlyHidden);
  fields.password.input.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalidInput = null;

  for (const fieldName of FIELD_ORDER) {
    touched[fieldName] = true;
    const isValid = validateField(fieldName);

    if (!isValid && !firstInvalidInput) {
      firstInvalidInput = fields[fieldName].input;
    }
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
    return;
  }

  showConfirmation();
});

resetFormBtn.addEventListener("click", () => {
  resetAllFields();
  confirmationPanel.hidden = true;
  form.hidden = false;
  fields.fullName.input.focus();
});

wireFieldEvents();
