import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenSettings,
  onOpenAuth,
  selectedLocation,
  setSelectedLocation,
  activeSection,
  setActiveSection,
  onSearchClick,
  isAuthenticated,
  user,
  onLogout,
}) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);

  const locations = [
    'Hyderabad',
    'Downtown (123 Pizza Lane)',
    'Suburban Hub (456 Crust Rd)',
    'East Side (789 Dough Ave)'
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF9F2]/90 dark:bg-[#1A1412]/90 backdrop-blur-md border-b border-orange-100 dark:border-stone-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group text-left"
          >
            <span className="material-icons-round text-primary text-3xl sm:text-4xl group-hover:rotate-12 transition-transform">
              local_pizza
            </span>
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                NAME <span className="text-secondary dark:text-orange-500">REZA</span>
              </span>
              <span className="text-[10px] tracking-widest text-slate-500 dark:text-stone-400 font-bold uppercase -mt-1">
                Artisanal Hearth
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700 dark:text-stone-300">
            {[
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Menu' },
              { id: 'offers', label: 'Offers' },
              { id: 'party', label: 'Party Order' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors py-1 hover:text-primary ${
                  activeSection === link.id
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Location Dropdown & Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Location Selector (Tablet/Desktop) */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
              className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-stone-300 px-3.5 py-2 rounded-full bg-orange-100/60 dark:bg-stone-800/80 hover:bg-orange-100 dark:hover:bg-stone-800 transition-colors"
            >
              <span className="material-icons-round text-primary text-base">location_on</span>
              <span className="max-w-[130px] truncate">Delivering to {selectedLocation}</span>
              <span className="material-icons-round text-slate-400 text-sm">expand_more</span>
            </button>

            {locationDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-orange-100 dark:border-stone-800 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-stone-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Select Delivery Hub
                </div>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedLocation(loc.split(' ')[0]);
                      setLocationDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-orange-50 dark:hover:bg-stone-800 flex items-center justify-between ${
                      selectedLocation === loc.split(' ')[0] ? 'text-primary font-bold bg-orange-50/50 dark:bg-stone-800/50' : 'text-slate-700 dark:text-stone-300'
                    }`}
                  >
                    <span>{loc}</span>
                    {selectedLocation === loc.split(' ')[0] && (
                      <span className="material-icons-round text-sm text-primary">check</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Button */}
          <button
            onClick={onSearchClick}
            className="p-2 rounded-full hover:bg-orange-100/60 dark:hover:bg-stone-800 text-slate-700 dark:text-stone-300 transition-colors"
            title="Search menu"
          >
            <span className="material-icons-round text-xl">search</span>
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-full hover:bg-orange-100/60 dark:hover:bg-stone-800 text-slate-700 dark:text-stone-300 transition-colors"
            title="App Settings & Dark Mode"
          >
            <span className="material-icons-round text-xl">settings</span>
          </button>

          {/* Cart Badge Button */}
          <button
            onClick={onOpenCart}
            className="p-2.5 rounded-full bg-primary text-white hover:bg-secondary transition-all shadow-md shadow-primary/20 relative flex items-center justify-center active:scale-95"
            title="View Cart Basket"
          >
            <span className="material-icons-round text-xl">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-stone-900 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Pizza Builder Link (visible always on desktop) */}
          <button
            onClick={() => navigate('/builder')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-orange-100/60 dark:bg-stone-800 text-slate-700 dark:text-stone-300 hover:bg-primary hover:text-white font-bold text-xs transition-all shadow-sm"
          >
            <span className="material-icons-round text-sm">build_circle</span>
            <span>Build Pizza</span>
          </button>

          {/* Auth-aware button */}
          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => navigate('/orders')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-orange-50 dark:bg-stone-800 text-primary font-bold text-xs hover:bg-primary hover:text-white transition-all"
              >
                <span className="material-icons-round text-sm">receipt_long</span>
                <span>Orders</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-slate-200 dark:border-stone-700 text-slate-500 hover:border-red-400 hover:text-red-500 font-bold text-xs transition-all"
              >
                <span className="material-icons-round text-sm">logout</span>
                <span className="max-w-[80px] truncate">{user?.name || 'Account'}</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold text-xs transition-all shadow-sm"
            >
              <span className="material-icons-round text-sm">person</span>
              <span>Login / Signup</span>
            </button>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full lg:hidden hover:bg-orange-100/60 dark:hover:bg-stone-800 text-slate-700 dark:text-stone-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            <span className="material-icons-round text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-stone-900 border-b border-orange-100 dark:border-stone-800 px-6 py-6 space-y-4 shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-stone-800">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Navigation</span>
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <span className="material-icons-round text-sm">settings</span>
              <span>Dark Mode & Preferences</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'home', label: 'Home', icon: 'home' },
              { id: 'menu', label: 'Our Menu', icon: 'restaurant_menu' },
              { id: 'offers', label: 'Hot Deals', icon: 'local_offer' },
              { id: 'party', label: 'Party Order', icon: 'celebration' },
              { id: 'about', label: 'About Us', icon: 'info' },
              { id: 'contact', label: 'Contact Details', icon: 'contact_support' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2.5 p-3 rounded-2xl text-xs font-bold transition-all text-left ${
                  activeSection === item.id
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-orange-50/60 dark:bg-stone-800/60 text-slate-700 dark:text-stone-200'
                }`}
              >
                <span className="material-icons-round text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full py-3 bg-primary text-white font-bold text-sm rounded-full shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              <span className="material-icons-round text-base">login</span>
              <span>Login or Create Account</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
