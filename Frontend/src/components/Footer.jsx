import React from 'react';

export default function Footer({ onNavClick }) {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-icons-round text-primary text-3xl">local_pizza</span>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                NAME <span className="text-secondary">REZA</span>
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Artisanal hearth-baked pizza delivered hot and fresh in 30 minutes. Hand-stretched dough, organic San Marzano sauce, and volcanic stone oven excellence.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-primary text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <span className="material-icons-round text-lg">public</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-primary text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <span className="material-icons-round text-lg">play_circle_filled</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => onNavClick('home')} className="hover:text-primary transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('menu')} className="hover:text-primary transition-colors">
                  Full Artisanal Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('offers')} className="hover:text-primary transition-colors">
                  Hot Deals &amp; Coupons
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('party')} className="hover:text-primary transition-colors">
                  Party Catering &amp; Bulk Quote
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('about')} className="hover:text-primary transition-colors">
                  About Our Hearth Oven
                </button>
              </li>
            </ul>
          </div>

          {/* Kitchen Hours & Hubs */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">Kitchen &amp; Delivery</h4>
            <p className="text-xs text-stone-400">
              Open 7 days a week: <strong className="text-stone-200">11:00 AM – 11:30 PM</strong>
            </p>
            <p className="text-xs text-stone-400">
              Hotline: <strong className="text-stone-200">+1 (555) 000-REZA</strong>
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                Secured Payments:
              </span>
              <span className="px-2 py-1 bg-stone-800 rounded text-[10px] font-bold text-stone-300">
                VISA
              </span>
              <span className="px-2 py-1 bg-stone-800 rounded text-[10px] font-bold text-stone-300">
                MasterCard
              </span>
              <span className="px-2 py-1 bg-stone-800 rounded text-[10px] font-bold text-stone-300">
                UPI / NetBanking
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Name Pizza. All Rights Reserved. Artisanal Hearth &amp; Express Delivery.</p>
          <div className="flex gap-4">
            <a href="#home" className="hover:underline">Privacy Policy</a>
            <a href="#home" className="hover:underline">Terms of Service</a>
            <a href="#home" className="hover:underline">Allergen Info</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
