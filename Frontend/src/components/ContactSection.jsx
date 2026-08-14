import React, { useState } from 'react';

export default function ContactSection() {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 bg-[#FFF9F2] dark:bg-[#1A1412] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="rounded-3xl bg-white dark:bg-stone-900 border border-orange-100 dark:border-stone-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Map & Location Info Column */}
          <div className="lg:col-span-6 relative p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-cover bg-center min-h-[400px]" style={{
            backgroundImage: `linear-gradient(to bottom, rgba(26,20,18,0.85), rgba(26,20,18,0.92)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBHOwdC3GrIURXd4TipP8-Xs7eb1oIQomb7vnv1HM9Ql1R1pBkkhCnl7cWuEgV3bOrGO7P6MGioDUGMjhH0GEEiS8UXxXfUX1xRu5ME1njvmBaU-yHE6t9Af9VdetGFxPxiafRIWoyb11uxqUc5bmuLd3Z3CB2LqEV8YIwmhgtVjh8qCwHV0oVjGsFfu-btvLZ7KA9o0BIp42ofs5NtdEt4_76cJB1FReSNItxAGa4FCSb8NUnMeOwEnw")`
          }}>
            <div className="space-y-4 text-white z-10">
              <span className="px-3.5 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest inline-block">
                Get In Touch
              </span>
              <h3 className="font-display text-3xl font-extrabold">Visit Our Hearth Kitchen</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Have a question about allergen details, group reservations, or custom pizza toppings? Reach out to our hotline team anytime.
              </p>
            </div>

            <div className="space-y-4 text-white text-xs font-semibold z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                  <span className="material-icons-round text-lg">schedule</span>
                </div>
                <div>
                  <p className="text-[10px] text-stone-400 font-normal uppercase">Opening Hours</p>
                  <p>Mon - Sun: 11:00 AM - 11:30 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                  <span className="material-icons-round text-lg">phone_in_talk</span>
                </div>
                <div>
                  <p className="text-[10px] text-stone-400 font-normal uppercase">Direct Hotline</p>
                  <p>+1 (555) 000-REZA / +1 (555) 000-PIZZA</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                  <span className="material-icons-round text-lg">mail</span>
                </div>
                <div>
                  <p className="text-[10px] text-stone-400 font-normal uppercase">Customer Support</p>
                  <p>support@namepizza.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-6">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Send Us a Message
            </h3>

            {formSent && (
              <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2 animate-fade-in">
                <span className="material-icons-round">check_circle</span>
                <span>Thank you! Your message has been sent to our team.</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-stone-300 mb-1">Message</label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary hover:bg-secondary text-white font-extrabold text-xs rounded-full shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
              >
                <span className="material-icons-round text-base">send</span>
                <span>Send Message</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
