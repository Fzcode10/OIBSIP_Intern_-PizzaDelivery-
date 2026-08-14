import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { login, register, forgotPassword } from '../api/auth.js';

// tab: 'login' | 'signup' | 'forgot'
export default function AuthModal({ isOpen, onClose, showToast }) {
  const { login: authLogin, isAuthenticated, user, logout } = useAuth();
  const [tab, setTab] = useState('login');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Shared
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetErrors = () => setError('');

  const handleLogin = async (e) => {
    e.preventDefault();
    resetErrors();
    setLoading(true);
    try {
      const res = await login(loginEmail, loginPassword);
      authLogin(res.data.token, res.data.user);
      if (showToast) showToast(`Welcome back, ${res.data.user.name}! 🍕`);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    resetErrors();
    if (signupPassword.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try {
      await register(signupName, signupEmail, signupPassword);
      if (showToast) showToast('Account created! Check your email to verify your account.');
      // Switch to login tab after signup
      setTab('login');
      setLoginEmail(signupEmail);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    resetErrors();
    setLoading(true);
    try {
      await forgotPassword(forgotEmail);
      setForgotSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset email.');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchTab = (newTab) => {
    setError('');
    setForgotSent(false);
    setTab(newTab);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-stone-900 text-slate-900 dark:text-stone-100 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-orange-100 dark:border-stone-800 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-stone-800 transition-colors"
        >
          <span className="material-icons-round text-xl">close</span>
        </button>

        {/* ── Logged-in state ── */}
        {isAuthenticated ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <span className="material-icons-round">verified_user</span>
            </div>
            <h3 className="font-display text-2xl font-bold">Welcome, {user?.name}!</h3>
            <p className="text-xs text-slate-500 dark:text-stone-400">
              You're signed in as <strong>{user?.email}</strong>. Enjoy express checkout and reward points.
            </p>
            <div className="flex gap-2 flex-col">
              <button
                onClick={onClose}
                className="w-full py-3 bg-primary text-white font-bold text-xs rounded-full shadow-md hover:bg-secondary transition-all"
              >
                Done
              </button>
              <button
                onClick={() => { logout(); onClose(); }}
                className="w-full py-2.5 border border-slate-200 dark:border-stone-700 text-slate-500 font-bold text-xs rounded-full hover:bg-slate-50 dark:hover:bg-stone-800 transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : tab === 'forgot' ? (
          /* ── Forgot Password ── */
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <h3 className="font-display text-2xl font-bold">Forgot Password?</h3>
              <p className="text-xs text-slate-500 dark:text-stone-400">
                Enter your email and we'll send a reset link.
              </p>
            </div>

            {forgotSent ? (
              <div className="text-center space-y-3 py-2">
                <span className="material-icons-round text-emerald-500 text-4xl">mark_email_read</span>
                <p className="text-sm font-semibold text-slate-700 dark:text-stone-300">
                  Check your inbox! A reset link has been sent to <strong>{forgotEmail}</strong>.
                </p>
                <button
                  onClick={() => handleSwitchTab('login')}
                  className="text-xs text-primary font-bold hover:underline"
                >
                  ← Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 text-xs font-semibold border border-red-200 dark:border-red-900">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-xs rounded-full shadow-lg transition-all disabled:opacity-60"
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchTab('login')}
                  className="w-full text-center text-xs text-slate-500 hover:text-primary font-semibold"
                >
                  ← Back to Login
                </button>
              </form>
            )}
          </div>
        ) : (
          /* ── Login / Signup Tabs ── */
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <h3 className="font-display text-2xl font-bold">
                {tab === 'login' ? 'Login to Name Pizza' : 'Create an Account'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-stone-400">
                Unlock exclusive offers &amp; faster delivery
              </p>
            </div>

            {/* Tab switcher */}
            <div className="flex bg-orange-50 dark:bg-stone-800 p-1 rounded-2xl text-xs font-bold">
              <button
                onClick={() => handleSwitchTab('login')}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  tab === 'login' ? 'bg-white dark:bg-stone-900 text-primary shadow-sm' : 'text-slate-500'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => handleSwitchTab('signup')}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  tab === 'signup' ? 'bg-white dark:bg-stone-900 text-primary shadow-sm' : 'text-slate-500'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error banner */}
            {error && (
              <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 text-xs font-semibold border border-red-200 dark:border-red-900">
                {error}
              </div>
            )}

            {tab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => handleSwitchTab('forgot')}
                    className="text-xs text-primary font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-xs rounded-full shadow-lg shadow-primary/20 transition-all disabled:opacity-60"
                >
                  {loading ? 'Signing in...' : 'Login'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-xs rounded-full shadow-lg shadow-primary/20 transition-all disabled:opacity-60"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
