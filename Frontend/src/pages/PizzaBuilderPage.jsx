import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getBuilderOptions } from '../api/pizzas';
import { useAuth } from '../context/AuthContext';

// Pricing for custom pizza
const CUSTOM_PIZZA_BASE_PRICE = 249; // base price in ₹
const VEG_PRICE_EACH = 20;           // per vegetable topping

const STEPS = ['Base', 'Sauce', 'Cheese', 'Veggies'];

export default function PizzaBuilderPage({ onAddCustomToCart }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [options, setOptions] = useState({ bases: [], sauces: [], cheeses: [], vegetables: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedBase, setSelectedBase] = useState('');
  const [selectedSauce, setSelectedSauce] = useState('');
  const [selectedCheese, setSelectedCheese] = useState('');
  const [selectedVeggies, setSelectedVeggies] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/', { replace: true });
      return;
    }
    const fetchOptions = async () => {
      try {
        const res = await getBuilderOptions();
        setOptions(res.data.data);
      } catch {
        setError('Could not load pizza builder options. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, [isAuthenticated, navigate]);

  const totalPrice = CUSTOM_PIZZA_BASE_PRICE + selectedVeggies.length * VEG_PRICE_EACH;

  const toggleVeggie = (veg) => {
    setSelectedVeggies((prev) =>
      prev.includes(veg) ? prev.filter((v) => v !== veg) : [...prev, veg]
    );
  };

  const canProceed = () => {
    if (step === 0) return !!selectedBase;
    if (step === 1) return !!selectedSauce;
    if (step === 2) return !!selectedCheese;
    return true;
  };

  const handleAddToCart = () => {
    const customPizza = {
      id: `custom-${Date.now()}`,
      name: `Custom Pizza (${selectedBase})`,
      category: 'Custom',
      description: `Base: ${selectedBase} • Sauce: ${selectedSauce} • Cheese: ${selectedCheese}${selectedVeggies.length ? ' • ' + selectedVeggies.join(', ') : ''}`,
      price: totalPrice,
      rating: 5.0,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUyIN0F-iAmVKxX64DWqZYqWYvNPWZ8ydtG2opm4nACgj7NXXwFOGkgJ6fooRFko7GgsgtGAUUqda4DwR0_p2sscpjfVQk-xjE5KnmJNNcu8ur4YG7Vwzq2aiwyBoAY3CdjgFq588qZcCDCNNAVgnDwWdsDORDRYgZAWqvxSH6th8lC77gRizvIOLtPQTMbdRooMZdr-Y3XUPhrUf_zZkWtQxGES7o1Z8x1aosBSDrpmQ_5xptXizGrQ',
      isVeg: true,
      spiceLevel: 0,
      isCustom: true,
      customDetails: {
        base: selectedBase,
        sauce: selectedSauce,
        cheese: selectedCheese,
        vegetables: selectedVeggies,
      },
    };
    if (onAddCustomToCart) onAddCustomToCart(customPizza, quantity);
    setAdded(true);
    setTimeout(() => navigate('/'), 1500);
  };

  if (!isAuthenticated) return null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] flex items-center justify-center">
        <div className="text-center space-y-3">
          <span className="material-icons-round text-primary text-5xl animate-spin">autorenew</span>
          <p className="text-slate-600 dark:text-stone-400 font-semibold">Loading builder options...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <span className="material-icons-round text-red-400 text-5xl">error_outline</span>
          <p className="text-slate-600 dark:text-stone-400">{error}</p>
          <Link to="/" className="text-primary font-bold hover:underline">← Back to Menu</Link>
        </div>
      </div>
    );
  }

  // Step content
  const stepContent = [
    // Step 0: Base
    <div key="base" className="space-y-3">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Choose Your Base</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.bases.map((base) => (
          <button
            key={base}
            onClick={() => setSelectedBase(base)}
            className={`p-4 rounded-2xl border-2 text-left transition-all font-semibold text-sm ${
              selectedBase === base
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-orange-100 dark:border-stone-700 hover:border-primary bg-white dark:bg-stone-800 text-slate-700 dark:text-stone-200'
            }`}
          >
            <span className="material-icons-round text-base mr-2 align-middle">
              {selectedBase === base ? 'radio_button_checked' : 'radio_button_unchecked'}
            </span>
            {base}
          </button>
        ))}
      </div>
    </div>,

    // Step 1: Sauce
    <div key="sauce" className="space-y-3">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Choose Your Sauce</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.sauces.map((sauce) => (
          <button
            key={sauce}
            onClick={() => setSelectedSauce(sauce)}
            className={`p-4 rounded-2xl border-2 text-left transition-all font-semibold text-sm ${
              selectedSauce === sauce
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-orange-100 dark:border-stone-700 hover:border-primary bg-white dark:bg-stone-800 text-slate-700 dark:text-stone-200'
            }`}
          >
            <span className="material-icons-round text-base mr-2 align-middle">
              {selectedSauce === sauce ? 'radio_button_checked' : 'radio_button_unchecked'}
            </span>
            {sauce}
          </button>
        ))}
      </div>
    </div>,

    // Step 2: Cheese
    <div key="cheese" className="space-y-3">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Choose Your Cheese</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.cheeses.map((cheese) => (
          <button
            key={cheese}
            onClick={() => setSelectedCheese(cheese)}
            className={`p-4 rounded-2xl border-2 text-left transition-all font-semibold text-sm ${
              selectedCheese === cheese
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-orange-100 dark:border-stone-700 hover:border-primary bg-white dark:bg-stone-800 text-slate-700 dark:text-stone-200'
            }`}
          >
            <span className="material-icons-round text-base mr-2 align-middle">
              {selectedCheese === cheese ? 'radio_button_checked' : 'radio_button_unchecked'}
            </span>
            {cheese}
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Vegetables (multi-select)
    <div key="veggies" className="space-y-3">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Add Vegetables</h3>
      <p className="text-xs text-slate-500 dark:text-stone-400">Select as many as you like. +₹20 per topping.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {options.vegetables.map((veg) => {
          const selected = selectedVeggies.includes(veg);
          return (
            <button
              key={veg}
              onClick={() => toggleVeggie(veg)}
              className={`p-3 rounded-2xl border-2 text-center transition-all font-semibold text-sm ${
                selected
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                  : 'border-orange-100 dark:border-stone-700 hover:border-emerald-400 bg-white dark:bg-stone-800 text-slate-700 dark:text-stone-200'
              }`}
            >
              <span className="material-icons-round text-base block mb-1">
                {selected ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="text-xs">{veg}</span>
            </button>
          );
        })}
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="text-xs text-slate-500 hover:text-primary font-semibold">
            ← Back to Menu
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            🍕 Build Your Pizza
          </h1>
          <p className="text-sm text-slate-500 dark:text-stone-400">Craft your perfect custom pizza, step by step.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-1">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div
                className={`flex-1 h-2 rounded-full transition-all ${
                  i <= step ? 'bg-primary' : 'bg-slate-200 dark:bg-stone-700'
                }`}
              />
              {i < STEPS.length - 1 && <div className="w-1" />}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {STEPS.map((label, i) => (
            <span key={label} className={i <= step ? 'text-primary' : ''}>{label}</span>
          ))}
        </div>

        {/* Step Card */}
        <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-orange-100 dark:border-stone-800 shadow-md space-y-4">
          {stepContent[step]}
        </div>

        {/* Summary card (step 3) */}
        {step === 3 && (selectedBase || selectedSauce || selectedCheese) && (
          <div className="bg-orange-50 dark:bg-stone-800/60 rounded-3xl p-4 border border-orange-100 dark:border-stone-700 space-y-2 text-xs">
            <p className="font-bold text-slate-700 dark:text-stone-300 uppercase tracking-wider text-[10px]">Your Pizza Summary</p>
            {selectedBase && <p><span className="text-slate-500">Base:</span> <strong>{selectedBase}</strong></p>}
            {selectedSauce && <p><span className="text-slate-500">Sauce:</span> <strong>{selectedSauce}</strong></p>}
            {selectedCheese && <p><span className="text-slate-500">Cheese:</span> <strong>{selectedCheese}</strong></p>}
            {selectedVeggies.length > 0 && (
              <p><span className="text-slate-500">Veggies:</span> <strong>{selectedVeggies.join(', ')}</strong></p>
            )}
            <div className="flex items-center gap-3 pt-2 border-t border-orange-200 dark:border-stone-700">
              <span className="text-slate-500">Quantity:</span>
              <div className="flex items-center gap-2 bg-white dark:bg-stone-900 px-3 py-1 rounded-xl border border-orange-200 dark:border-stone-700">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="font-bold text-slate-500 hover:text-primary">-</button>
                <span className="font-bold w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="font-bold text-slate-500 hover:text-primary">+</button>
              </div>
              <span className="ml-auto font-extrabold text-primary text-base">₹{totalPrice * quantity}</span>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex-1 py-3 border-2 border-orange-200 dark:border-stone-700 rounded-full font-bold text-sm text-slate-700 dark:text-stone-300 hover:border-primary hover:text-primary transition-all"
            >
              ← Back
            </button>
          )}

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="flex-1 py-3 bg-primary text-white font-extrabold text-sm rounded-full shadow-lg hover:bg-secondary transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next: {STEPS[step + 1]} →
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={added || !selectedBase || !selectedSauce || !selectedCheese}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-full shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span className="material-icons-round text-base">add_shopping_cart</span>
              {added ? 'Added! Redirecting...' : `Add to Basket — ₹${totalPrice * quantity}`}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
