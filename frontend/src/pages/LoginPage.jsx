/**
 * LoginPage.jsx — User login screen.
 *
 * Routes:
 *   /login → this page
 *
 * On success: calls auth.login() and navigates to /dashboard.
 * GitHub OAuth button is a UI placeholder — real OAuth in Phase 3.
 */

import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiGet, apiPost } from '../api/api';
import { useAuth } from '../context/AuthContext';

import { getBackendUrl } from '../api/config';

const BACKEND_URL = getBackendUrl();

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    const githubError = searchParams.get('error');
    if (token) {
      localStorage.setItem('token', token);

      apiGet('/auth/me')
        .then((res) => {
          const user = res?.data?.user || res?.data || res?.user;
          login({ user, token });
          navigate('/dashboard');
        })
        .catch((err) => {
          console.error('Failed to fetch user after GitHub OAuth:', err);
          localStorage.removeItem('token');
          setError('GitHub sign-in failed. Please try again.');
        });
    } else if (githubError) {
      setError(decodeURIComponent(githubError));
    }
  }, [searchParams, login, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiPost('/auth/login', form);
      login(res);            // store token + set user in context
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-split">
        {/* Left: White Professional Brand & Platform Overview */}
        <div className="auth-brand-panel">
          <div className="auth-brand-badge">
            <span className="auth-brand-badge-dot" />
            Mini Deploy Platform
          </div>

          <h1 className="auth-brand-title">
            Deploy from GitHub to <span>live containers</span> in seconds.
          </h1>

          <p className="auth-brand-desc">
            A lightweight, self-hosted PaaS for automated Docker builds, real-time log streaming,
            health checks, and zero-downtime rollbacks.
          </p>

          <div className="auth-features">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div>
                <div className="auth-feature-title">Automated Docker Pipelines</div>
                <div className="auth-feature-text">Clone, build, and launch isolated containers with automatic port routing.</div>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <div>
                <div className="auth-feature-title">Live Logs &amp; Resource Metrics</div>
                <div className="auth-feature-text">Stream build output via WebSockets and monitor CPU &amp; memory usage.</div>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
              </div>
              <div>
                <div className="auth-feature-title">One-Click Rollback &amp; Webhooks</div>
                <div className="auth-feature-text">Auto-deploy on GitHub push and safely roll back to any live release.</div>
              </div>
            </div>
          </div>

          <div className="auth-status-pill">
            <span className="auth-status-dot" />
            All deployment services operational
          </div>
        </div>

        {/* Right: Crisp White Login Card */}
        <div>
          <div className="auth-logo" style={{ marginBottom: 18 }}>
            <div className="auth-logo-title">
              <div className="auth-logo-dot" />
              Mini Deploy Platform
            </div>
          </div>

          <div className="auth-card">
            <h2 className="auth-heading">Welcome back</h2>
            <p className="auth-subheading">Sign in to manage your projects and deployments</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <div className="auth-input-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    style={{ paddingRight: 40 }}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="auth-input-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                id="login-submit"
                type="submit"
                className="btn btn-primary btn-full btn-lg"
                disabled={loading}
                style={{ marginTop: 8 }}
              >
                {loading ? <span className="spinner" style={{ borderTopColor: 'white' }} /> : 'Sign In'}
              </button>
            </form>

            {/* GitHub OAuth */}
            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span className="auth-divider-text">or continue with</span>
              <div className="auth-divider-line" />
            </div>

            <a
              href={`${BACKEND_URL}/api/auth/github`}
              id="github-login-btn"
              className="btn auth-github-btn btn-full"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.3-1.23 3.3-1.23.65 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Continue with GitHub
            </a>

            <div className="auth-footer">
              Don&apos;t have an account?{' '}
              <Link to="/signup">Create account</Link>
            </div>
            <div className="auth-footer-secondary">
              Platform administrator?{' '}
              <Link to="/admin/login">Admin login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
