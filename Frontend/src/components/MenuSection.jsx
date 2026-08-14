import React, { useState } from 'react';
import { ALL_PIZZAS } from '../data.js';

export default function MenuSection({ onAddToCart, onApplyCoupon, searchQuery, setSearchQuery, currency }) {
  const [activeCategory, setActiveCategory] = useState('Pizzas');
  const [vegOnly, setVegOnly] = useState(false);

  const categories = ['Deals', 'Pizzas', 'Melts', 'Sides', 'Pastas', 'Desserts', 'Drinks'];

  const filteredItems = ALL_PIZZAS.filter((item) => {
    const matchesCategory = activeCategory === 'Deals' ? item.category === 'Deals' : item.category === activeCategory;
    const matchesVeg = vegOnly ? item.isVeg : true;
    const matchesSearch = searchQuery.trim() === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesVeg && matchesSearch;
  });

  return (
    <section id="menu" className="py-12 sm:py-16 bg-[#FFF4E8]/50 dark:bg-[#16110F] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
            Handcrafted Hearth Menu
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
            Explore Our Delicious Menu
          </h2>
          <p className="text-slate-600 dark:text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-medium">
            From iconic wood-fired crusts to mouthwatering melts and sides, find your favorite craving.
          </p>
        </div>

        {/* Coupon Offers Row */}
        <section id="offers" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left z-10">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
                Limited Offer
              </span>
              <h3 className="font-display text-2xl font-extrabold">Flat {currency}125 OFF</h3>
              <p className="text-xs text-amber-100 font-medium">
                On minimum order value of {currency}500. Use Code <strong className="font-bold underline">HUT125</strong>
              </p>
            </div>
            <button
              onClick={() => onApplyCoupon('HUT125')}
              className="z-10 px-6 py-2.5 rounded-full bg-white text-orange-600 font-extrabold text-xs shadow-lg hover:bg-amber-50 transition-all active:scale-95 whitespace-nowrap"
            >
              Apply Code HUT125
            </button>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-red-600 to-primary text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left z-10">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
                Weekend Special
              </span>
              <h3 className="font-display text-2xl font-extrabold">Flat {currency}100 OFF</h3>
              <p className="text-xs text-red-100 font-medium">
                On minimum order value of {currency}400. Use Code <strong className="font-bold underline">HUT100</strong>
              </p>
            </div>
            <button
              onClick={() => onApplyCoupon('HUT100')}
              className="z-10 px-6 py-2.5 rounded-full bg-white text-primary font-extrabold text-xs shadow-lg hover:bg-orange-50 transition-all active:scale-95 whitespace-nowrap"
            >
              Apply Code HUT100
            </button>
          </div>
        </section>

        {/* Filter Controls Bar: Search & Veg Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-stone-900 p-4 rounded-3xl shadow-sm border border-orange-100 dark:border-stone-800">
          
          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <span className="material-icons-round absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizzas, sides, beverages..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-orange-50/50 dark:bg-stone-800 border border-orange-100 dark:border-stone-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary text-slate-800 dark:text-stone-100"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <span className="material-icons-round text-sm">cancel</span>
              </button>
            )}
          </div>

          {/* Veg Only Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-700 dark:text-stone-300 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border-2 border-emerald-600 flex items-center justify-center p-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </span>
              Vegetarian Only
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 dark:bg-stone-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>

        </div>

        {/* Category Tabs Scrollbar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-orange-100 dark:border-stone-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105'
                  : 'bg-white dark:bg-stone-800 text-slate-700 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-700'
              }`}
            >
              {cat === 'Deals' && <span className="material-icons-round text-base text-amber-300">local_offer</span>}
              {cat === 'Pizzas' && <span className="material-icons-round text-base">local_pizza</span>}
              {cat === 'Melts' && <span className="material-icons-round text-base">bakery_dining</span>}
              {cat === 'Sides' && <span className="material-icons-round text-base">fastfood</span>}
              {cat === 'Drinks' && <span className="material-icons-round text-base">local_bar</span>}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-stone-900 rounded-3xl p-8 border border-orange-100 dark:border-stone-800">
            <span className="material-icons-round text-5xl text-slate-300 dark:text-stone-700 mb-3">search_off</span>
            <h3 className="font-display text-xl font-bold">No menu items found</h3>
            <p className="text-xs text-slate-500 dark:text-stone-400 mt-1">
              Try adjusting your search query or vegetarian filter toggle.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-stone-900 rounded-3xl p-5 border border-orange-100/80 dark:border-stone-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Item Image with Badges */}
                  <div className="relative overflow-hidden rounded-2xl mb-4 bg-orange-50 dark:bg-stone-800 h-48 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Veg / Non-Veg Indicator */}
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md p-1 rounded-lg shadow-sm">
                      <div
                        className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${
                          item.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Badge */}
                    {item.badge && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-primary text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                        {item.badge}
                      </span>
                    )}

                    {/* Rating Tag */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/80 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                      <span className="material-icons-round text-amber-400 text-xs">star</span>
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      {item.spiceLevel > 0 && (
                        <div className="flex items-center text-red-500 text-xs" title={`Spice level: ${item.spiceLevel}`}>
                          {'🌶️'.repeat(item.spiceLevel)}
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-stone-400 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Price & Add to Cart Footer */}
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-stone-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">Starting at</span>
                    <span className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                      {currency}{item.price}
                    </span>
                  </div>

                  <button
                    onClick={() => onAddToCart(item)}
                    className="px-5 py-2.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-extrabold shadow-md shadow-primary/20 transition-all flex items-center gap-1.5 active:scale-95"
                  >
                    <span className="material-icons-round text-base">add_shopping_cart</span>
                    <span>ADD</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
