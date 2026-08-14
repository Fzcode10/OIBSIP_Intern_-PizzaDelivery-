import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

// Landing page components (existing, untouched)
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import MenuSection from './components/MenuSection.jsx';
import PartyOrderSection from './components/PartyOrderSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import BasketDrawer from './components/BasketDrawer.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import AuthModal from './components/AuthModal.jsx';
import Footer from './components/Footer.jsx';

// New pages
import EmailVerifyPage from './pages/EmailVerifyPage.jsx';
import ResetPasswordPage from './pages/ResetPasswordPage.jsx';
import PizzaBuilderPage from './pages/PizzaBuilderPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';

import { ALL_PIZZAS, COUPONS } from './data.js';
import { useAuth } from './context/AuthContext.jsx';

// ─── Landing Page (existing single-page layout) ───────────────────────────
function HomePage({ onAddCustomToCart }) {
  const { isAuthenticated, user, logout } = useAuth();

  const [darkMode, setDarkMode] = useState(false);
  const [currency, setCurrency] = useState('₹');
  const [cartItems, setCartItems] = useState([
    { id: 'initial-1', pizza: ALL_PIZZAS[0], quantity: 1 },
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState(COUPONS[0]);
  const [selectedLocation, setSelectedLocation] = useState('Hyderabad');
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (pizza) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.pizza.id === pizza.id);
      if (existing) {
        return prev.map((item) =>
          item.pizza.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: `item-${Date.now()}`, pizza, quantity: 1 }];
    });
    showToast(`Added "${pizza.name}" to your basket!`);
  };

  const handleAddAddon = (addon) => {
    const addonPizza = {
      id: addon.id,
      name: addon.name,
      category: 'Sides',
      description: 'Side add-on',
      price: addon.price,
      rating: 4.8,
      image: addon.image,
      isVeg: true,
      spiceLevel: 0,
    };
    handleAddToCart(addonPizza);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyCoupon = (code) => {
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      showToast(`Coupon "${coupon.code}" applied! Saved ${currency}${coupon.discount}`);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen font-sans-display bg-[#FFF9F2] dark:bg-[#1A1412] text-slate-900 dark:text-stone-100 transition-colors duration-300 relative selection:bg-primary selection:text-white">

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 dark:bg-stone-800/90 text-white text-xs font-bold px-6 py-3 rounded-full shadow-2xl backdrop-blur-md border border-amber-500/30 flex items-center gap-2 animate-bounce">
          <span className="material-icons-round text-primary text-base">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Primary Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onSearchClick={() => scrollToSection('menu')}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={logout}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onExploreClick={() => scrollToSection('menu')}
          onOrderClick={() => setAuthOpen(true)}
          currency={currency}
        />

        <MenuSection
          onAddToCart={handleAddToCart}
          onApplyCoupon={handleApplyCoupon}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          currency={currency}
        />

        <PartyOrderSection currency={currency} />
        <AboutSection />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer onNavClick={scrollToSection} />

      {/* Basket Drawer */}
      <BasketDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddAddon={handleAddAddon}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
        currency={currency}
        onClearCart={() => setCartItems([])}
        isAuthenticated={isAuthenticated}
        onOpenAuth={() => setAuthOpen(true)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        showToast={showToast}
      />
    </div>
  );
}

// ─── Root App with Routing ────────────────────────────────────────────────
export default function App() {
  const [customToAdd, setCustomToAdd] = useState(null);

  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<HomePage onAddCustomToCart={setCustomToAdd} />} />

      {/* Auth flow pages */}
      <Route path="/auth/verify-email/:token" element={<EmailVerifyPage />} />
      <Route path="/auth/reset-password/:token" element={<ResetPasswordPage />} />

      {/* Protected user pages */}
      <Route path="/builder" element={<PizzaBuilderPage />} />
      <Route path="/orders" element={<OrdersPage />} />

      {/* Admin pages (completely separate from user flow) */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />

      {/* Fallback */}
      <Route path="*" element={
        <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] flex flex-col items-center justify-center gap-4">
          <span className="material-icons-round text-primary text-6xl">local_pizza</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">404 — Page Not Found</h1>
          <a href="/" className="text-primary font-bold hover:underline">← Back to Homepage</a>
        </div>
      } />
    </Routes>
  );
}
