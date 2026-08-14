import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { resetPassword } from '../api/auth';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (password !== confirm) return setError('Passwords do not match.');

    setLoading(true);
    try {
      await resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-orange-100 dark:border-stone-800 space-y-6">

        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-icons-round text-primary text-3xl">lock_reset</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Reset Password</h2>
          <p className="text-xs text-slate-500 dark:text-stone-400">Enter your new password below.</p>
        </div>

        {success ? (
          <div className="text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="material-icons-round text-emerald-600 text-3xl">check_circle</span>
            </div>
            <p className="text-sm font-bold text-emerald-600">Password reset successfully!</p>
            <p className="text-xs text-slate-500">Redirecting to homepage in 3 seconds...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 text-xs font-semibold border border-red-200 dark:border-red-900">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">New Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Confirm Password</label>
              <input
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repeat your new password"
                className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-sm rounded-full shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>

            <div className="text-center">
              <Link to="/" className="text-xs text-primary hover:underline font-semibold">← Back to Homepage</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
