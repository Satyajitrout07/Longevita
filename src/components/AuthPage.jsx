import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Check,
} from 'lucide-react';
import authLoginPhoto from '../assets/auth-login.webp';
import authSignupPhoto from '../assets/auth-signup.webp';
import {
  AUTH_LIMITS,
  digitsOnly,
  getPasswordStrength,
  validateAuthForm,
  validateField,
} from '../utils/authValidation';

const inputClass = (hasError) =>
  `w-full px-4 py-3 rounded-xl border text-[14.5px] text-slate-900 dark:text-white bg-white dark:bg-slate-800/90 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
    hasError
      ? 'border-red-400 dark:border-red-500/80 focus:border-red-500 focus:ring-red-500/15'
      : 'border-slate-200 dark:border-slate-700 focus:border-teal-600 dark:focus:border-teal-400 focus:ring-teal-500/10'
  }`;

export default function AuthPage({
  initialMode = 'signup',
  onNavigate,
}) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);

  const { login, register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});

  const passwordStrength = mode === 'signup' ? getPasswordStrength(formData.password) : { label: '', level: 0 };

  const showFieldError = (name) => Boolean(touched[name] && fieldErrors[name]);

  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === 'mobile') {
      value = digitsOnly(value);
    } else if (name === 'email') {
      value = value.slice(0, AUTH_LIMITS.email);
    } else if (name === 'fullName') {
      value = value.slice(0, AUTH_LIMITS.fullNameMax);
    } else if (name === 'password') {
      value = value.slice(0, AUTH_LIMITS.passwordMax);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError('');

    if (touched[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: validateField(mode, name, value),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === 'email' || name === 'fullName') {
      value = value.trim();
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setTouched((prev) => ({ ...prev, [name]: true }));
    setFieldErrors((prev) => ({
      ...prev,
      [name]: validateField(mode, name, value),
    }));
  };

  const resetFieldValidation = () => {
    setFieldErrors({});
    setTouched({});
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError('');
    setSuccess('');

    const nextTouched =
      mode === 'signup'
        ? { fullName: true, email: true, mobile: true, password: true }
        : { email: true, password: true };
    setTouched((prev) => ({ ...prev, ...nextTouched }));

    const nextErrors = validateAuthForm(mode, formData);
    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (mode === 'signup' && !agreedToTerms) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }

    setLoading(true);

    try {
      let user;

      if (mode === 'signup') {
        // Current backend DTO accepts fullName, email and password.
        // Mobile is not sent until the backend supports it.
        user = await register({
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        });
      } else {
        user = await login({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        });
      }

      setSuccess(
        mode === 'signup'
          ? 'Account created successfully!'
          : 'Login successful!'
      );

      const role = String(user?.role || 'MEMBER').toUpperCase();

      window.setTimeout(() => {
        if (
          role === 'ADMIN' ||
          role === 'CLINIC_ADMIN' ||
          role === 'SUPER_ADMIN'
        ) {
          onNavigate('admin');
        } else {
          onNavigate('dashboard');
        }
      }, 400);
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07131D] flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans selection:bg-teal-100 selection:text-teal-900 transition-colors duration-300">

      {/* Container Card */}
      <div className="w-full max-w-5xl bg-white dark:bg-[#0D1D2C] rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 min-h-[640px] transition-colors duration-300">

        {/* Left Side: Form Panel */}
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">

          <div>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              aria-label="Back to home"
              title="Back to home"
              className="mb-6 inline-flex items-center gap-2 rounded-lg px-2 py-2 -ml-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0A1C2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to home</span>
            </button>

            {/* Top Bar */}
            <div className="mb-8 flex items-center">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center">
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    aria-hidden="true"
                  >
                    <path
                      d="M17 31C16 23 9.5 13 4 8C7.5 7.5 15.5 12 17.5 20C18.5 25 18 29 17 31Z"
                      fill="#0F5B54"
                    />
                    <path
                      d="M18 27C19.5 18 24.5 9 32 5C30.5 12 26 22 20 28C19 29 18 28 18 27Z"
                      fill="#10B981"
                    />
                  </svg>
                </div>

                <span className="text-[23px] font-bold tracking-[-0.03em] text-[#0A1C2A] transition-colors duration-200 dark:text-white">
                  Longevita
                </span>
              </div>
            </div>

            {/* Title */}
            <div className="mb-7">
              <h1 className="text-[28px] sm:text-[32px] font-bold text-[#0A1C2A] dark:text-white tracking-[-0.02em] leading-tight mb-2 transition-colors duration-200">
                {mode === 'signup' ? 'Create your account' : 'Welcome back'}
              </h1>

              <p className="text-[14.5px] text-slate-500 dark:text-slate-400 font-normal transition-colors duration-200">
                {mode === 'signup'
                  ? 'Start your preventive health journey.'
                  : 'Continue your preventive health journey.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:border-red-900 dark:text-red-400"
                >
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-400"
                >
                  {success}
                </div>
              )}

              {/* Full Name */}
              {mode === 'signup' && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="fullName"
                      className="block text-[13.5px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      Full name
                    </label>
                    <span
                      className={`text-[11.5px] tabular-nums ${
                        formData.fullName.length >= AUTH_LIMITS.fullNameMax
                          ? 'font-medium text-red-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {formData.fullName.length}/{AUTH_LIMITS.fullNameMax}
                    </span>
                  </div>

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    maxLength={AUTH_LIMITS.fullNameMax}
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your full name"
                    aria-invalid={showFieldError('fullName')}
                    aria-describedby={showFieldError('fullName') ? 'fullName-error' : undefined}
                    className={inputClass(showFieldError('fullName'))}
                  />
                  {showFieldError('fullName') && (
                    <p id="fullName-error" role="alert" className="mt-1.5 text-[12.5px] leading-snug text-red-600 dark:text-red-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>
              )}

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[13.5px] font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {mode === 'signup' ? 'Email address' : 'Email'}
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="username"
                  inputMode="email"
                  maxLength={AUTH_LIMITS.email}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={
                    mode === 'signup'
                      ? 'Enter your email address'
                      : 'Enter your registered email address'
                  }
                  aria-invalid={showFieldError('email')}
                  aria-describedby={showFieldError('email') ? 'email-error' : undefined}
                  className={inputClass(showFieldError('email'))}
                />
                {showFieldError('email') && (
                  <p id="email-error" role="alert" className="mt-1.5 text-[12.5px] leading-snug text-red-600 dark:text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-[13.5px] font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Mobile number
                  </label>

                  <div
                    className={`flex items-center px-3.5 py-2.5 rounded-xl border transition-all bg-white dark:bg-slate-800/90 ${
                      showFieldError('mobile')
                        ? 'border-red-400 dark:border-red-500/80 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/15'
                        : 'border-slate-200 dark:border-slate-700 focus-within:border-teal-600 dark:focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/10'
                    }`}
                  >

                    {/* India Flag */}
                    <div className="flex items-center gap-2 pr-3 border-r border-slate-200 dark:border-slate-700 shrink-0">
                      <svg
                        className="w-6 h-4 rounded-xs shadow-2xs overflow-hidden"
                        viewBox="0 0 900 600"
                        aria-label="India flag"
                      >
                        <path fill="#FF9933" d="M0 0h900v200H0z" />
                        <path fill="#FFFFFF" d="M0 200h900v200H0z" />
                        <path fill="#128807" d="M0 400h900v200H0z" />
                        <circle
                          cx="450"
                          cy="300"
                          r="80"
                          fill="none"
                          stroke="#000080"
                          strokeWidth="10"
                        />
                        <circle cx="450" cy="300" r="16" fill="#000080" />
                      </svg>

                      <span className="text-[14.5px] font-medium text-slate-700 dark:text-slate-200">
                        +91
                      </span>
                    </div>

                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={AUTH_LIMITS.mobileDigits}
                      pattern="[6-9][0-9]{9}"
                      value={formData.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your mobile number"
                      aria-invalid={showFieldError('mobile')}
                      aria-describedby={showFieldError('mobile') ? 'mobile-error' : undefined}
                      className="w-full pl-3.5 py-0.5 bg-transparent text-slate-900 dark:text-white text-[14.5px] focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>
                  {showFieldError('mobile') && (
                    <p id="mobile-error" role="alert" className="mt-1.5 text-[12.5px] leading-snug text-red-600 dark:text-red-400">
                      {fieldErrors.mobile}
                    </p>
                  )}
                </div>
              )}

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-[13.5px] font-medium text-slate-700 dark:text-slate-300"
                  >
                    Password
                  </label>

                  {mode === 'login' && (
                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Password reset link sent to your email.');
                      }}
                      className="text-[13px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Forgot password?
                    </a>
                  )}
                </div>

                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    autoComplete={
                      mode === 'signup' ? 'new-password' : 'current-password'
                    }
                    maxLength={AUTH_LIMITS.passwordMax}
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={
                      mode === 'signup'
                        ? 'Create a password'
                        : 'Enter your password'
                    }
                    aria-invalid={showFieldError('password')}
                    aria-describedby={
                      [
                        showFieldError('password') ? 'password-error' : null,
                        mode === 'signup' && formData.password ? 'password-strength' : null,
                      ]
                        .filter(Boolean)
                        .join(' ') || undefined
                    }
                    className={`${inputClass(showFieldError('password'))} pr-11`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {showFieldError('password') && (
                  <p id="password-error" role="alert" className="mt-1.5 text-[12.5px] leading-snug text-red-600 dark:text-red-400">
                    {fieldErrors.password}
                  </p>
                )}
                {mode === 'signup' && formData.password ? (
                  <div id="password-strength" className="mt-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {[1, 2, 3].map((bar) => (
                        <span
                          key={bar}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            passwordStrength.level >= bar
                              ? passwordStrength.level === 1
                                ? 'bg-red-400'
                                : passwordStrength.level === 2
                                  ? 'bg-amber-400'
                                  : 'bg-teal-500'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <p
                      className={`mt-1.5 text-[12px] font-medium ${
                        passwordStrength.level === 1
                          ? 'text-red-600 dark:text-red-400'
                          : passwordStrength.level === 2
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-teal-700 dark:text-teal-400'
                      }`}
                    >
                      Password strength: {passwordStrength.label}
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Terms and Remember Me */}
              {mode === 'signup' ? (
                <div className="flex items-start gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setAgreedToTerms(!agreedToTerms)}
                    className={`mt-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center transition-colors ${
                      agreedToTerms
                        ? 'bg-[#0A1C2A] dark:bg-teal-500 text-white dark:text-[#06131D]'
                        : 'border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                    }`}
                    aria-checked={agreedToTerms}
                    role="checkbox"
                  >
                    {agreedToTerms && (
                      <Check className="w-3 h-3 stroke-[3]" />
                    )}
                  </button>

                  <label
                    onClick={() => setAgreedToTerms(!agreedToTerms)}
                    className="text-[12.5px] text-slate-600 dark:text-slate-400 cursor-pointer select-none leading-tight"
                  >
                    I agree to the{' '}
                    <a
                      href="#terms"
                      onClick={(e) => e.stopPropagation()}
                      className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a
                      href="#privacy"
                      onClick={(e) => e.stopPropagation()}
                      className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </label>
                </div>
              ) : (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setRememberMe(!rememberMe)}
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center transition-colors ${
                      rememberMe
                        ? 'bg-[#0A1C2A] dark:bg-teal-500 text-white dark:text-[#06131D]'
                        : 'border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                    }`}
                    aria-checked={rememberMe}
                    role="checkbox"
                  >
                    {rememberMe && (
                      <Check className="w-3 h-3 stroke-[3]" />
                    )}
                  </button>

                  <span
                    onClick={() => setRememberMe(!rememberMe)}
                    className="text-[13px] text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  >
                    Remember me for 30 days
                  </span>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading || (mode === 'signup' && !agreedToTerms)}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0A1C2A] dark:bg-teal-500 dark:text-[#06131D] dark:hover:bg-teal-400 hover:bg-[#142C3E] text-white text-[15px] font-semibold transition-all duration-150 shadow-sm hover:shadow active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading
                    ? 'Please wait...'
                    : mode === 'signup'
                      ? 'Create account'
                      : 'Log in'}
                </button>
              </div>
            </form>
          </div>

          {/* Bottom Switcher */}
          <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800 text-center">
            {mode === 'signup' ? (
              <p className="text-[13.5px] text-slate-600 dark:text-slate-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    resetFieldValidation();
                    setMode('login');
                  }}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline ml-1 focus:outline-none cursor-pointer"
                >
                  Log in
                </button>
              </p>
            ) : (
              <p className="text-[13.5px] text-slate-600 dark:text-slate-400">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    resetFieldValidation();
                    setMode('signup');
                  }}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline ml-1 focus:outline-none cursor-pointer"
                >
                  Sign up
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Right Side: Healthcare photograph */}
        <div className="relative hidden overflow-hidden bg-[#E8F4F2] lg:col-span-6 lg:block">
          <img
            src={mode === 'signup' ? authSignupPhoto : authLoginPhoto}
            alt={
              mode === 'signup'
                ? 'Doctor discussing preventive health guidance with a patient in a modern clinic'
                : 'Doctor reviewing medical information with a patient during a consultation'
            }
            className="absolute inset-0 h-full w-full object-cover object-[center_28%] select-none"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1C2A]/55 via-transparent to-[#0A1C2A]/10" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-12">
            <div>
              <h2 className="max-w-sm text-[34px] font-extrabold leading-[1.18] tracking-[-0.03em] text-white xl:text-[38px]">
                Proactive care <br />
                today for a <br />
                healthier tomorrow.
              </h2>
            </div>

            <div className="flex max-w-[320px] items-start gap-3 rounded-2xl border border-white/20 bg-black/30 px-5 py-4 backdrop-blur-md">
              <div className="mt-0.5 font-serif text-2xl leading-none text-white/90">
                “
              </div>
              <p className="text-[15px] font-medium leading-snug text-white/95">
                Health is a journey <br />
                not a destination.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}