import React from 'react';
import { LOCATIONS } from '../data.js';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white dark:bg-stone-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              Our Artisanal Story
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Baked in Tradition, <br />
              <span className="text-primary">Crafted with Passion</span>
            </h2>

            <p className="text-slate-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
              At Name Pizza, we believe every slice should tell a story. From fermentation of our 48-hour sourdough base to our 800°F volcanic stone hearths, we respect the ancient art of Neapolitan pizza making while incorporating vibrant local seasonings.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-orange-50/60 dark:bg-stone-800/60 border border-orange-100 dark:border-stone-800 space-y-1">
                <span className="material-icons-round text-primary text-2xl">eco</span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">100% Organic</h4>
                <p className="text-[11px] text-slate-500 dark:text-stone-400">
                  Vine-ripened tomatoes &amp; cold-pressed extra virgin olive oil.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/60 dark:bg-stone-800/60 border border-orange-100 dark:border-stone-800 space-y-1">
                <span className="material-icons-round text-secondary text-2xl">local_fire_department</span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Hearth Fired</h4>
                <p className="text-[11px] text-slate-500 dark:text-stone-400">
                  Authentic 90-second wood oven bake for a leopard-spotted crust.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-orange-100 dark:border-stone-800 h-64">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2szROyu1SSbvbhp4W58irurZQBfDRaaqQqUjsgYsKVFlY7njihG2jddLGM0P6HSVUu3ZR6dJqZdm1SGOkjD5Oa0IcP9eF2a4kdqKh68OdpuucDSKgYTc8Pyzoc9Qfy-CGmrDsyFxnuaB4hxMMRpWawK2rg7_LDw3n_KP78bjvD0a3rTTV7ip1PYneAl9o9P7OnOgoF6rx-L3atHmvQhPejs-3mdz_hwb1drYL8uHer5bXQosrvMUQIQ"
                alt="Fresh Veggie Pizza Ingredients"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-orange-100 dark:border-stone-800 h-64 mt-8">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDk0oPYhEJyT97gKKFkyDyZGFmwOis9AP3IvRjytv5YnCIXJuqWlPZUFtV8ranHgb84BiqsuJTwJm31oRHBtbe8fGvJLu5gu221jSFWUv9ONKOyN5zo5Bp4Hsszh-aE7eKHCSvIzi0N2E1cN_cp2p66fZIaOAlaLKmxFYmrDoTsq8_MXD7drdIZW2wn9HRezz305ae5qMVLIDfV0Pv06tBT5AQV96tIwdLeFHaSL5o6r2TV6CyfkCvXw"
                alt="Wood Fired Hearth Pizza"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>

        {/* Kitchen Hubs & Locations */}
        <div className="pt-8 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Our Express Kitchen Hubs
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-stone-400">
              Strategically placed for 30-minute hot delivery across the city.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="p-6 rounded-3xl bg-orange-50/50 dark:bg-stone-800/50 border border-orange-100 dark:border-stone-800 space-y-3 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-2 text-primary font-bold text-base">
                  <span className="material-icons-round">storefront</span>
                  <h4>{loc.name}</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
                  {loc.address}
                </p>
                <a
                  href={`tel:${loc.phone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <span className="material-icons-round text-sm">phone</span>
                  <span>{loc.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
