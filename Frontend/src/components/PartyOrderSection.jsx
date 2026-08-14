import React, { useState } from 'react';

export default function PartyOrderSection({ currency }) {
  const [partyForm, setPartyForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: '25-50 Guests',
    location: 'Hyderabad Downtown',
    preferences: ''
  });

  const [submittedModal, setSubmittedModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!partyForm.fullName || !partyForm.phone) {
      alert('Please fill in your name and contact phone number.');
      return;
    }
    setSubmittedModal(true);
  };

  return (
    <section id="party" className="py-16 bg-white dark:bg-stone-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Banner Section */}
        <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-amber-900/30">
          
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-500/30">
              <span className="material-icons-round text-base">celebration</span>
              <span>Party &amp; Corporate Catering</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-amber-50">
              Planning a Party? <br />
              <span className="text-secondary">We've Got You Covered!</span>
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Host stress-free birthday bashes, corporate team lunches, or game nights with Name Pizza. Enjoy custom bulk pizza combos, scheduled hot delivery, and up to 25% off on group orders.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold pt-2">
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="material-icons-round text-secondary text-lg">local_shipping</span>
                <span>Timed Hotline Delivery</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="material-icons-round text-secondary text-lg">loyalty</span>
                <span>Flat 25% Group Savings</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="material-icons-round text-secondary text-lg">restaurant</span>
                <span>Custom Crusts &amp; Sides</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="rounded-3xl overflow-hidden border-4 border-amber-500/20 shadow-2xl group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYxQqVH4y89H27MCGEos8d6ivAndeSkwlMN1tKiRhn3m_2F6ZgN_xxzrPHg2_T8hSdQfxObg1sw-F-T-aTJQCFrfZhSZf2KSmwDWAzWr2HUH6W6Wxg7eSj_2ta9JUAON5dDKZSZd4cSxZTrPpy2baU59rqWGY_ADpQKLGeEHJT_HyXFOvUHywLAEhdXt5P-rswqr5DavmQm64PG94TateL7H505SoN3HsIrIuSc_hBD4LEzs404atBA"
                alt="Pizza Party Celebration"
                className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>

        {/* Party Inquiry Form */}
        <div className="mt-12 bg-orange-50/50 dark:bg-stone-800/50 p-6 sm:p-10 rounded-3xl border border-orange-100 dark:border-stone-800 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Request a Custom Party Quote
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-stone-400">
              Fill out your party details below and our master chef will curate a tailored menu package within 15 minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sarah Connor"
                value={partyForm.fullName}
                onChange={(e) => setPartyForm({ ...partyForm, fullName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Contact Phone *
              </label>
              <input
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                value={partyForm.phone}
                onChange={(e) => setPartyForm({ ...partyForm, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="sarah@example.com"
                value={partyForm.email}
                onChange={(e) => setPartyForm({ ...partyForm, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Event Date
              </label>
              <input
                type="date"
                value={partyForm.eventDate}
                onChange={(e) => setPartyForm({ ...partyForm, eventDate: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Estimated Guest Count
              </label>
              <select
                value={partyForm.guestCount}
                onChange={(e) => setPartyForm({ ...partyForm, guestCount: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>10-25 Guests (approx 8 Pizzas)</option>
                <option>25-50 Guests (approx 16 Pizzas)</option>
                <option>50-100 Guests (approx 30 Pizzas)</option>
                <option>100+ Guests (Mega Event)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Preferred Kitchen Hub
              </label>
              <select
                value={partyForm.location}
                onChange={(e) => setPartyForm({ ...partyForm, location: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Hyderabad Central Hub</option>
                <option>Downtown (123 Pizza Lane)</option>
                <option>Suburban Hub (456 Crust Rd)</option>
                <option>East Side (789 Dough Ave)</option>
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1.5">
                Dietary Preferences / Special Requests
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Need 5 Gluten-Free crusts, 10 Veggie Supremes, and extra spicy wings..."
                value={partyForm.preferences}
                onChange={(e) => setPartyForm({ ...partyForm, preferences: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-stone-900 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-8 py-3 bg-primary hover:bg-secondary text-white font-extrabold text-xs rounded-full shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
              >
                <span className="material-icons-round text-lg">send</span>
                <span>Submit Party Quote Inquiry</span>
              </button>
            </div>

          </form>
        </div>

      </div>

      {/* Party Submitted Confirmation Modal */}
      {submittedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-stone-900 text-slate-900 dark:text-stone-100 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-orange-100 dark:border-stone-800 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <span className="material-icons-round">check_circle</span>
            </div>
            <h3 className="font-display text-2xl font-bold">Party Inquiry Received!</h3>
            <p className="text-xs text-slate-500 dark:text-stone-400 leading-relaxed">
              Thank you, <strong className="text-slate-800 dark:text-stone-200">{partyForm.fullName}</strong>! Our party catering desk will call you at <strong className="text-slate-800 dark:text-stone-200">{partyForm.phone}</strong> shortly to finalize your discount menu and dispatch schedule.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setSubmittedModal(false)}
                className="w-full py-3 bg-primary text-white font-bold text-xs rounded-full shadow-md hover:bg-secondary transition-all"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
