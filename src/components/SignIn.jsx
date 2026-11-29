import { useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import AuthLayout from './AuthLayout.jsx';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from './icons.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn({ onSignedIn, onGoToSignUp }) {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const trimmedEmail = email.trim();
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      setError('');
      setSubmitting(true);
      try {
        await login(trimmedEmail, password);
        onSignedIn?.();
      } catch (err) {
        setError(err?.message || 'Sign in failed. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
    [email, password, login, onSignedIn]
  );

  return (
    <AuthLayout
      title={t('auth.signIn')}
      subtitle="Join Tayari and start your exam prep journey"
      footer={
        onGoToSignUp ? (
          <p className="auth-card__footer">
            Don&apos;t have an account?{' '}
            <button type="button" onClick={onGoToSignUp}>
              Create account
            </button>
          </p>
        ) : null
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-field">
          <label className="form-field__label" htmlFor="signin-email">
            {t('auth.email')}
          </label>
          <div className="form-field__control">
            <MailIcon />
            <input
              id="signin-email"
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
          <label className="form-field__label" htmlFor="signin-password">
            {t('auth.password')}
          </label>
          <div className="form-field__control">
            <LockIcon />
            <input
              id="signin-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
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

        <button type="submit" className="auth-submit" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </AuthLayout>
  );
}
