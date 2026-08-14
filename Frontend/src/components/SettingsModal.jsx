import React from 'react';

export default function SettingsModal({ isOpen, onClose, darkMode, setDarkMode, currency, setCurrency }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-stone-900 text-slate-900 dark:text-stone-100 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-orange-100 dark:border-stone-800 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-stone-800 transition-colors"
          aria-label="Close settings"
        >
          <span className="material-icons-round">close</span>
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round">settings</span>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold">Preferences & Settings</h3>
            <p className="text-xs text-slate-500 dark:text-stone-400">Customize your app experience</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-orange-50/50 dark:bg-stone-800/60 border border-orange-100 dark:border-stone-700">
            <div className="flex items-center gap-3">
              <span className="material-icons-round text-primary text-2xl">
                {darkMode ? 'dark_mode' : 'light_mode'}
              </span>
              <div>
                <p className="font-bold text-sm">Dark Theme Mode</p>
                <p className="text-xs text-slate-500 dark:text-stone-400">
                  {darkMode ? 'Comfortable dark colors' : 'Warm artisanal light layout'}
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-12 h-7 bg-slate-200 dark:bg-stone-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          {/* Currency Display Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-orange-50/50 dark:bg-stone-800/60 border border-orange-100 dark:border-stone-700">
            <div className="flex items-center gap-3">
              <span className="material-icons-round text-primary text-2xl">payments</span>
              <div>
                <p className="font-bold text-sm">Currency Preference</p>
                <p className="text-xs text-slate-500 dark:text-stone-400">Choose preferred price symbol</p>
              </div>
            </div>

            <div className="flex items-center bg-white dark:bg-stone-900 rounded-xl p-1 border border-orange-200 dark:border-stone-700 text-xs font-bold">
              <button
                onClick={() => setCurrency('$')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currency === '$'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 dark:text-stone-400'
                }`}
              >
                $ USD
              </button>
              <button
                onClick={() => setCurrency('₹')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currency === '₹'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 dark:text-stone-400'
                }`}
              >
                ₹ INR
              </button>
            </div>
          </div>

          {/* Location Delivery Preference */}
          <div className="p-4 rounded-2xl bg-orange-50/50 dark:bg-stone-800/60 border border-orange-100 dark:border-stone-700 space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <span className="material-icons-round text-lg">near_me</span>
              <span>Default Delivery Hub</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-stone-400">
              Orders are dispatched from your nearest hearth location for 30-minute delivery.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-full shadow-md hover:bg-secondary transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
