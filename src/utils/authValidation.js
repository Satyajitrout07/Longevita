export const AUTH_LIMITS = {
  email: 254,
  passwordMin: 8,
  passwordMax: 128,
  fullNameMin: 2,
  fullNameMax: 80,
  mobileDigits: 10,
};

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

const NAME_PATTERN = /^[\p{L}][\p{L}\s'-]*$/u;

export function validateEmail(value) {
  const trimmed = String(value ?? '').trim();

  if (!trimmed) {
    return 'Email address is required.';
  }

  if (trimmed.length > AUTH_LIMITS.email) {
    return 'Email address cannot exceed 254 characters.';
  }

  if (/\s/.test(trimmed) || !EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address.';
  }

  return '';
}

export function validateLoginPassword(value) {
  const password = String(value ?? '');

  if (!password || !password.trim()) {
    return 'Password is required.';
  }

  if (password.length < AUTH_LIMITS.passwordMin) {
    return 'Password must contain at least 8 characters.';
  }

  if (password.length > AUTH_LIMITS.passwordMax) {
    return 'Password cannot exceed 128 characters.';
  }

  return '';
}

export function validateSignupPassword(value) {
  const password = String(value ?? '');

  if (!password || !password.trim()) {
    return 'Password is required.';
  }

  if (password.length < AUTH_LIMITS.passwordMin) {
    return 'Password must contain at least 8 characters.';
  }

  if (password.length > AUTH_LIMITS.passwordMax) {
    return 'Password cannot exceed 128 characters.';
  }

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
    return 'Password must contain an uppercase letter, lowercase letter, number, and special character.';
  }

  return '';
}

export function validateFullName(value) {
  const raw = String(value ?? '');
  const trimmed = raw.trim();

  if (!trimmed) {
    return 'Full name is required.';
  }

  if (trimmed.length < AUTH_LIMITS.fullNameMin) {
    return 'Name must contain at least 2 characters.';
  }

  if (raw.length > AUTH_LIMITS.fullNameMax) {
    return 'Name cannot exceed 80 characters.';
  }

  if (!NAME_PATTERN.test(trimmed)) {
    return 'Please enter a valid name.';
  }

  return '';
}

export function digitsOnly(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, AUTH_LIMITS.mobileDigits);
}

export function validateMobile(value) {
  const digits = digitsOnly(value);

  if (!digits) {
    return 'Mobile number is required.';
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }

  return '';
}

export function getPasswordStrength(password) {
  const value = String(password ?? '');

  if (!value) {
    return { label: '', level: 0 };
  }

  let score = 0;
  if (value.length >= AUTH_LIMITS.passwordMin) score += 1;
  if (value.length >= 12) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  if (score <= 2) return { label: 'Weak', level: 1 };
  if (score <= 4) return { label: 'Medium', level: 2 };
  return { label: 'Strong', level: 3 };
}

export function validateAuthForm(mode, formData) {
  const errors = {};

  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;

  if (mode === 'signup') {
    const nameError = validateFullName(formData.fullName);
    if (nameError) errors.fullName = nameError;

    const mobileError = validateMobile(formData.mobile);
    if (mobileError) errors.mobile = mobileError;

    const passwordError = validateSignupPassword(formData.password);
    if (passwordError) errors.password = passwordError;
  } else {
    const passwordError = validateLoginPassword(formData.password);
    if (passwordError) errors.password = passwordError;
  }

  return errors;
}

export function validateField(mode, name, value) {
  switch (name) {
    case 'fullName':
      return validateFullName(value);
    case 'email':
      return validateEmail(value);
    case 'mobile':
      return validateMobile(value);
    case 'password':
      return mode === 'signup'
        ? validateSignupPassword(value)
        : validateLoginPassword(value);
    default:
      return '';
  }
}
