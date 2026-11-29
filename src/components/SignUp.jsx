import { useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import { UserIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon } from './icons.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUp({ onSignedUp, onGoToSignIn }) {
  const { signup } = useAuth();
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (fullName.trim().length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!EMAIL_PATTERN.test(email.trim())) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (!agreed) {
        setError('Please agree to the Terms of Service and Privacy Policy.');
        return;
      }
      setError('');
      setSubmitting(true);
      try {
        await signup({ fullName: fullName.trim(), email: email.trim(), password });
        onSignedUp?.();
      } catch (err) {
        setError(err?.message || 'Registration failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
    [fullName, email, password, confirmPassword, agreed, signup, onSignedUp]
  );

  return (
    <AuthLayout
      title={t('auth.createAccount')}
      subtitle="Join Tayari and start your exam prep journey"
      footer={
        <p className="auth-card__footer">
          Already have an account?{' '}
          <button type="button" onClick={onGoToSignIn}>
            Sign in
          </button>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-field">
          <label className="form-field__label" htmlFor="signup-name">
            {t('auth.fullName')}
          </label>
          <div className="form-field__control">
            <UserIcon />
            <input
              id="signup-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="signup-email">
            {t('auth.email')}
          </label>
          <div className="form-field__control">
            <MailIcon />
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="signup-password">
            {t('auth.password')}
          </label>
          <div className="form-field__control">
            <LockIcon />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="form-field__toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="signup-confirm">
            {t('auth.confirmPassword')}
          </label>
          <div className="form-field__control">
            <LockIcon />
            <input
              id="signup-confirm"
              type={showConfirm ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="form-field__toggle"
              onClick={() => setShowConfirm((v) => !v)}
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        <label className="checkbox-row">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} required />
          <span>
            I agree to the{' '}
            <a href="#terms" onClick={(e) => { e.preventDefault(); window.alert('Terms of Service — coming soon.'); }}>
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#privacy" onClick={(e) => { e.preventDefault(); window.alert('Privacy Policy — coming soon.'); }}>
              Privacy Policy
            </a>
          </span>
        </label>

        <button type="submit" className="auth-submit" disabled={submitting}>
          {submitting ? 'Creating account...' : t('auth.createAccount')}
        </button>
      </form>
    </AuthLayout>
  );
}
