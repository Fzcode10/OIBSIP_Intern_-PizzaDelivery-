import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { verifyEmail } from '../api/auth';

export default function EmailVerifyPage() {
  const { token } = useParams();
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await verifyEmail(token);
        setMessage(res.data.message);
        setStatus('success');
      } catch (err) {
        setMessage(err.response?.data?.message || 'Verification failed. The link may have expired.');
        setStatus('error');
      }
    };
    verify();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-orange-100 dark:border-stone-800 space-y-6">
        
        {status === 'loading' && (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 dark:bg-stone-800 flex items-center justify-center animate-spin">
              <span className="material-icons-round text-primary text-3xl">autorenew</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Verifying...</h2>
            <p className="text-xs text-slate-500">Please wait while we verify your email.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
              <span className="material-icons-round text-emerald-600 text-3xl">verified_user</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Email Verified! 🎉</h2>
            <p className="text-xs text-slate-500 dark:text-stone-400">{message}</p>
            <Link
              to="/"
              className="block w-full py-3 bg-primary text-white font-bold text-sm rounded-full shadow-lg hover:bg-secondary transition-all"
            >
              Go to Homepage & Login
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center">
              <span className="material-icons-round text-red-500 text-3xl">error_outline</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Verification Failed</h2>
            <p className="text-xs text-slate-500 dark:text-stone-400">{message}</p>
            <Link
              to="/"
              className="block w-full py-3 border-2 border-primary text-primary font-bold text-sm rounded-full hover:bg-primary hover:text-white transition-all"
            >
              Back to Homepage
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
