import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminLogin } from '../api/admin';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminLogin(email, password);
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminUser', JSON.stringify(res.data.admin));
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center p-4">
      <div className="bg-stone-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-stone-800 space-y-6">

        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center">
            <span className="material-icons-round text-primary text-3xl">admin_panel_settings</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-white">Admin Portal</h1>
          <p className="text-xs text-stone-400">Pizza App Management Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-2xl bg-red-950/60 text-red-400 text-xs font-semibold border border-red-900">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-stone-400 mb-1.5 uppercase tracking-wider">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@pizzaapp.com"
              className="w-full px-4 py-2.5 rounded-2xl bg-stone-800 border border-stone-700 text-sm font-semibold text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-400 mb-1.5 uppercase tracking-wider">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-2xl bg-stone-800 border border-stone-700 text-sm font-semibold text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-sm rounded-full shadow-lg shadow-primary/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="material-icons-round text-sm animate-spin">autorenew</span>
                Signing in...
              </>
            ) : (
              <>
                <span className="material-icons-round text-sm">login</span>
                Sign In to Admin Portal
              </>
            )}
          </button>
        </form>

        <div className="text-center">
          <Link to="/" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
            ← Back to Customer Site
          </Link>
        </div>

        <p className="text-center text-[10px] text-stone-600">
          Admin access only. Not affiliated with user login.
        </p>
      </div>
    </div>
  );
}
