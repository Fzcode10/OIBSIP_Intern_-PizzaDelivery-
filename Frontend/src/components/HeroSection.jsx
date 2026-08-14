import React from 'react';

export default function HeroSection({ onExploreClick, onOrderClick, currency }) {
  return (
    <section id="home" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      
      {/* Decorative Background Glowing Elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-orange-300/20 dark:bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-red-400/15 dark:bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/80 dark:bg-stone-800/80 text-primary border border-orange-200 dark:border-stone-700 text-xs sm:text-sm font-bold tracking-wide shadow-sm animate-fade-in">
              <span className="material-icons-round text-base">star</span>
              <span>The Best Pizza in Town • Artisanal Wood-Fired</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Delicious Pizza <br />
              <span className="text-primary italic">Delivered Fresh</span> &amp; Fast
            </h1>

            <p className="text-slate-600 dark:text-stone-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Experience authentic hearth-baked pizza starting at only {currency}155. Hand-stretched dough, vine-ripened organic tomatoes, and 100% real buffalo mozzarella delivered right to your doorstep.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOrderClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-extrabold text-base shadow-xl shadow-primary/30 hover:bg-secondary hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                <span>Order Now / Login</span>
                <span className="material-icons-round text-xl">arrow_forward</span>
              </button>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white dark:bg-stone-800 text-slate-800 dark:text-stone-100 font-bold text-base border-2 border-orange-200 dark:border-stone-700 hover:border-primary hover:text-primary transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <span className="material-icons-round text-xl">restaurant_menu</span>
                <span>View Full Menu</span>
              </button>
            </div>

            {/* Quick Metrics & Guarantees */}
            <div className="pt-8 border-t border-orange-100 dark:border-stone-800 grid grid-cols-3 gap-4 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-primary">30 Mins</p>
                <p className="text-xs text-slate-500 dark:text-stone-400 font-semibold">Superfast Delivery</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-secondary dark:text-orange-400">4.9 ★</p>
                <p className="text-xs text-slate-500 dark:text-stone-400 font-semibold">50k+ Reviews</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">100%</p>
                <p className="text-xs text-slate-500 dark:text-stone-400 font-semibold">Fresh Ingredients</p>
              </div>
            </div>

          </div>

          {/* Right Column Floating Pizza Graphic */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Background Halo */}
            <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-primary/30 via-secondary/20 to-amber-200/40 dark:from-primary/20 dark:to-orange-900/30 absolute -z-10 blur-xl animate-pulse" />

            {/* Main Pizza Hero Image */}
            <div className="relative group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx__KaeqRad-1oo-wZQVQroJfOTVkYbwMGtSgbDCadknq3McW3G6YgPZAfgAPC-FN57RabiCTQY0Ie8SLaKC-tlElwooP3bq9NrlwPbpeHtzYYAL3NC-zdn9VVY4srtK3B0r-w3j6kMnMaEXSfe_ssyb7Je4gszxlm3XUTVpim7ObMhzwV3C0sqsN6vZpNKZ1zNvcDWEu_aFBqjQrLG8ZgRuKcBAEy_-Dbd_Qp7l8obqcngP8iXAHm1w"
                alt="Artisanal Hearth Pizza"
                className="w-full max-w-md sm:max-w-lg object-contain floating-pizza filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />

              {/* Floating Badge Overlay 1 */}
              <div className="absolute top-6 -left-4 sm:-left-8 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-orange-100 dark:border-stone-800 flex items-center gap-3 animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-stone-800 flex items-center justify-center text-primary">
                  <span className="material-icons-round">local_fire_department</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Wood-Fired Hearth</p>
                  <p className="text-[10px] text-slate-500 dark:text-stone-400">800°F Brick Oven</p>
                </div>
              </div>

              {/* Floating Badge Overlay 2 */}
              <div className="absolute bottom-6 -right-2 sm:-right-6 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-orange-100 dark:border-stone-800 flex items-center gap-3 animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600">
                  <span className="material-icons-round">eco</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Organic &amp; Veg Options</p>
                  <p className="text-[10px] text-slate-500 dark:text-stone-400">Fresh Farm Harvest</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
