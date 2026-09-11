// AuthShield - Real-Time Form Validation Engine
const formCard = document.getElementById('form-card');
const form = document.getElementById('signup-form');

const nameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const termsInput = document.getElementById('terms');
const togglePwBtn = document.getElementById('toggle-pw');

// Password checklist elements
const strengthLabel = document.getElementById('strength-label');
const strengthFill = document.getElementById('strength-fill');
const critLength = document.getElementById('crit-length');
const critUpper = document.getElementById('crit-upper');
const critNumber = document.getElementById('crit-number');
const critSpecial = document.getElementById('crit-special');

// Modal elements
const successModal = document.getElementById('success-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');

// Helpers for setting success / error on input groups
function setFieldState(groupEl, isValid, customMsg = null) {
  if (isValid) {
    groupEl.classList.remove('error');
    groupEl.classList.add('success');
  } else {
    groupEl.classList.remove('success');
    groupEl.classList.add('error');
    if (customMsg) {
      const msgEl = groupEl.querySelector('.error-msg');
      if (msgEl) msgEl.textContent = customMsg;
    }
  }
}

// 1. Full Name Validation
function validateName() {
  const group = document.getElementById('group-name');
  const val = nameInput.value.trim();
  const nameRegex = /^[a-zA-Z\s]{3,40}$/;

  if (val.length < 3) {
    setFieldState(group, false, 'Name must be at least 3 characters.');
    return false;
  }
  if (!nameRegex.test(val)) {
    setFieldState(group, false, 'Name can only contain letters and spaces.');
    return false;
  }
  setFieldState(group, true);
  return true;
}

// 2. Email Validation
function validateEmail() {
  const group = document.getElementById('group-email');
  const val = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(val)) {
    setFieldState(group, false, 'Please enter a valid email address.');
    return false;
  }
  setFieldState(group, true);
  return true;
}

// 3. Phone Validation
function validatePhone() {
  const group = document.getElementById('group-phone');
  const val = phoneInput.value.replace(/\D/g, ''); // Extract digits only

  if (val.length < 10) {
    setFieldState(group, false, 'Phone number must contain at least 10 digits.');
    return false;
  }
  setFieldState(group, true);
  return true;
}

// 4. Password & Strength Validation
function validatePassword() {
  const group = document.getElementById('group-password');
  const val = passwordInput.value;

  const hasLength = val.length >= 8;
  const hasUpper = /[A-Z]/.test(val);
  const hasNumber = /[0-9]/.test(val);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(val);

  // Update criteria dots
  critLength.classList.toggle('met', hasLength);
  critUpper.classList.toggle('met', hasUpper);
  critNumber.classList.toggle('met', hasNumber);
  critSpecial.classList.toggle('met', hasSpecial);

  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

  // Strength Bar Colors & Width
  if (score === 0) {
    strengthFill.style.width = '0%';
    strengthFill.style.backgroundColor = 'transparent';
    strengthLabel.textContent = 'Strength: --';
    strengthLabel.style.color = 'var(--text-muted)';
  } else if (score === 1) {
    strengthFill.style.width = '25%';
    strengthFill.style.backgroundColor = '#ef4444';
    strengthLabel.textContent = 'Strength: Weak';
    strengthLabel.style.color = '#ef4444';
  } else if (score === 2) {
    strengthFill.style.width = '50%';
    strengthFill.style.backgroundColor = '#f59e0b';
    strengthLabel.textContent = 'Strength: Fair';
    strengthLabel.style.color = '#f59e0b';
  } else if (score === 3) {
    strengthFill.style.width = '75%';
    strengthFill.style.backgroundColor = '#38bdf8';
    strengthLabel.textContent = 'Strength: Good';
    strengthLabel.style.color = '#38bdf8';
  } else {
    strengthFill.style.width = '100%';
    strengthFill.style.backgroundColor = '#10b981';
    strengthLabel.textContent = 'Strength: Strong';
    strengthLabel.style.color = '#10b981';
  }

  // Also re-validate confirm password if it has value
  if (confirmPasswordInput.value) {
    validateConfirmPassword();
  }

  const isValid = score >= 3;
  if (val.length === 0) {
    group.classList.remove('success', 'error');
    return false;
  }
  setFieldState(group, isValid);
  return isValid;
}

// 5. Confirm Password Validation
function validateConfirmPassword() {
  const group = document.getElementById('group-confirm-password');
  const val = confirmPasswordInput.value;
  const pwVal = passwordInput.value;

  if (!val || val !== pwVal) {
    setFieldState(group, false, 'Passwords do not match.');
    return false;
  }
  setFieldState(group, true);
  return true;
}

// 6. Terms Validation
function validateTerms() {
  const group = document.getElementById('group-terms');
  const isValid = termsInput.checked;
  group.classList.toggle('error', !isValid);
  return isValid;
}

// Toggle password visibility
togglePwBtn.addEventListener('click', () => {
  const isPw = passwordInput.type === 'password';
  passwordInput.type = isPw ? 'text' : 'password';
  confirmPasswordInput.type = isPw ? 'text' : 'password';
});

// Live Event Listeners
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
passwordInput.addEventListener('input', validatePassword);
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
termsInput.addEventListener('change', validateTerms);

// Form Submit Handler
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPwValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  const allValid = isNameValid && isEmailValid && isPhoneValid && isPwValid && isConfirmValid && isTermsValid;

  if (!allValid) {
    // Trigger shake animation
    formCard.classList.remove('shake');
    void formCard.offsetWidth; // Trigger reflow
    formCard.classList.add('shake');
    return;
  }

  // Show success modal
  successModal.classList.add('open');
});

modalCloseBtn.addEventListener('click', () => {
  successModal.classList.remove('open');
  form.reset();
  document.querySelectorAll('.form-group, .terms-group').forEach(g => {
    g.classList.remove('success', 'error');
  });
  strengthFill.style.width = '0%';
  strengthLabel.textContent = 'Strength: --';
  [critLength, critUpper, critNumber, critSpecial].forEach(el => el.classList.remove('met'));
});
