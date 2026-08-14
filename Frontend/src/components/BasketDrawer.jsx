import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIDE_ADDONS, COUPONS } from '../data.js';
import { createRazorpayOrder } from '../api/payments.js';
import { createOrder, verifyPayment } from '../api/orders.js';

export default function BasketDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onAddAddon,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  currency,
  onClearCart,
  isAuthenticated,
  onOpenAuth,
}) {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [orderSuccessModal, setOrderSuccessModal] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.pizza.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? (subtotal > 350 ? 0 : 30) : 0;
  const taxes = subtotal > 0 ? Math.round(subtotal * 0.05) : 0;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const totalPayable = Math.max(0, subtotal + deliveryFee + taxes - discount);

  const handleApplyCouponSubmit = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const found = COUPONS.find(
      (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase()
    );
    if (found) {
      if (subtotal < found.minOrder) {
        alert(`Minimum order value for ${found.code} is ${currency}${found.minOrder}`);
      } else {
        onApplyCoupon(found.code);
        setCouponCode('');
      }
    } else {
      alert('Invalid Coupon Code. Try HUT125 or HUT100!');
    }
  };

  /**
   * Razorpay Checkout Flow:
   * 1. Create backend order (pending) + Razorpay order
   * 2. Open Razorpay modal
   * 3. On payment success → verify signature → mark paid
   */
  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    // Require login before checkout
    if (!isAuthenticated) {
      onClose();
      onOpenAuth();
      return;
    }

    setCheckoutError('');
    setCheckoutLoading(true);

    try {
      // Build order items payload
      const items = cartItems.map((cartItem) => {
        if (cartItem.pizza.isCustom) {
          return {
            type: 'custom',
            base: cartItem.pizza.customDetails.base,
            sauce: cartItem.pizza.customDetails.sauce,
            cheese: cartItem.pizza.customDetails.cheese,
            vegetables: cartItem.pizza.customDetails.vegetables,
            quantity: cartItem.quantity,
            price: cartItem.pizza.price,
          };
        }
        return {
          type: 'menu',
          pizzaName: cartItem.pizza.name,
          quantity: cartItem.quantity,
          price: cartItem.pizza.price,
        };
      });

      // Step 1: Create backend order record
      const orderRes = await createOrder({
        items,
        totalAmount: totalPayable,
        discount,
        couponCode: appliedCoupon?.code || null,
      });
      const backendOrder = orderRes.data.data;

      // Step 2: Create Razorpay order (amount in paise = ₹ × 100)
      const payRes = await createRazorpayOrder(
        Math.round(totalPayable * 100),
        `receipt_${backendOrder._id}`
      );
      const { razorpayOrderId, keyId } = payRes.data.data;

      setCheckoutLoading(false);

      // Step 3: Open Razorpay Checkout modal
      // window.Razorpay is loaded via the <script> tag in index.html
      const rzp = new window.Razorpay({
        key: keyId,
        amount: Math.round(totalPayable * 100),
        currency: 'INR',
        order_id: razorpayOrderId,
        name: 'Name Pizza',
        description: `Order #${backendOrder._id.slice(-6).toUpperCase()}`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUyIN0F-iAmVKxX64DWqZYqWYvNPWZ8ydtG2opm4nACgj7NXXwFOGkgJ6fooRFko7GgsgtGAUUqda4DwR0_p2sscpjfVQk-xjE5KnmJNNcu8ur4YG7Vwzq2aiwyBoAY3CdjgFq588qZcCDCNNAVgnDwWdsDORDRYgZAWqvxSH6th8lC77gRizvIOLtPQTMbdRooMZdr-Y3XUPhrUf_zZkWtQxGES7o1Z8x1aosBSDrpmQ_5xptXizGrQ',
        theme: { color: '#e74c3c' },

        // Step 4: On success — verify signature with backend
        handler: async (response) => {
          try {
            setCheckoutLoading(true);
            const verifyRes = await verifyPayment(backendOrder._id, {
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            });
            setConfirmedOrder(verifyRes.data.data);
            setOrderSuccessModal(true);
            onClearCart();
          } catch {
            setCheckoutError('Payment verification failed. Please contact support with your payment ID.');
          } finally {
            setCheckoutLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setCheckoutLoading(false);
          },
        },
      });

      rzp.open();
    } catch (err) {
      setCheckoutLoading(false);
      const msg = err.response?.data?.message || 'Checkout failed. Please try again.';
      setCheckoutError(msg);
    }
  };

  const STATUS_STAGES = ['Order Received', 'In Kitchen', 'Sent to Delivery'];

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
        {/* Backdrop click to close */}
        <div className="flex-1" onClick={onClose} />

        {/* Drawer Body */}
        <div className="w-full max-w-md bg-white dark:bg-stone-900 text-slate-900 dark:text-stone-100 h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-orange-100 dark:border-stone-800">

          {/* Header */}
          <div className="p-5 border-b border-orange-100 dark:border-stone-800 flex items-center justify-between bg-orange-50/50 dark:bg-stone-800/50">
            <div className="flex items-center gap-2.5">
              <span className="material-icons-round text-primary text-2xl">shopping_bag</span>
              <h3 className="font-display text-xl font-bold">Your Order Basket</h3>
              <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-0.5 rounded-full">
                {cartItems.reduce((a, b) => a + b.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-stone-700 text-slate-500 transition-colors"
            >
              <span className="material-icons-round text-xl">close</span>
            </button>
          </div>

          {/* Cart Content Scrollable Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">

            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 rounded-full bg-orange-100 dark:bg-stone-800 text-orange-400 flex items-center justify-center mx-auto text-4xl">
                  <span className="material-icons-round">remove_shopping_cart</span>
                </div>
                <h4 className="font-display text-xl font-bold">Your Basket is Empty</h4>
                <p className="text-xs text-slate-500 dark:text-stone-400 max-w-xs mx-auto">
                  Looks like you haven't added any wood-fired pizzas yet! Explore our menu to start your order.
                </p>
              </div>
            ) : (
              <>
                {/* Cart Items List */}
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-orange-50/40 dark:bg-stone-800/40 border border-orange-100 dark:border-stone-800 flex items-center justify-between gap-3"
                    >
                      <img
                        src={item.pizza.image}
                        alt={item.pizza.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />

                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-xs truncate text-slate-900 dark:text-white">
                          {item.pizza.name}
                        </h5>
                        <p className="text-[11px] font-semibold text-primary">
                          {currency}{item.pizza.price}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-white dark:bg-stone-900 px-2.5 py-1 rounded-xl border border-orange-200 dark:border-stone-700">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-slate-500 hover:text-primary transition-colors font-bold text-xs"
                        >-</button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-slate-500 hover:text-primary transition-colors font-bold text-xs"
                        >+</button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        title="Remove item"
                      >
                        <span className="material-icons-round text-base">delete_outline</span>
                      </button>
                    </div>
                  ))}
                </div>

                {/* People Also Added */}
                <div className="pt-4 border-t border-slate-100 dark:border-stone-800 space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    People Also Added
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {SIDE_ADDONS.map((addon) => (
                      <div
                        key={addon.id}
                        className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-orange-100 dark:border-stone-700 flex flex-col justify-between space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <img src={addon.image} alt={addon.name} className="w-8 h-8 rounded-lg object-cover" />
                          <div className="min-w-0">
                            <p className="font-bold text-[11px] truncate">{addon.name}</p>
                            <p className="text-[10px] text-primary font-bold">{currency}{addon.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => onAddAddon(addon)}
                          className="w-full py-1 rounded-lg bg-orange-100 dark:bg-stone-700 text-primary hover:bg-primary hover:text-white text-[10px] font-extrabold transition-all flex items-center justify-center gap-1"
                        >
                          <span className="material-icons-round text-xs">add</span>
                          <span>ADD</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coupon Code Section */}
                <div className="pt-4 border-t border-slate-100 dark:border-stone-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Apply Coupon</span>
                    {appliedCoupon && (
                      <button
                        onClick={onRemoveCoupon}
                        className="text-[11px] font-bold text-red-500 hover:underline"
                      >
                        Remove ({appliedCoupon.code})
                      </button>
                    )}
                  </div>

                  {appliedCoupon ? (
                    <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-icons-round">local_offer</span>
                        <span>Coupon '{appliedCoupon.code}' Applied!</span>
                      </div>
                      <span className="text-emerald-700 dark:text-emerald-300">-{currency}{appliedCoupon.discount}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Try HUT125 or HUT100"
                        className="flex-1 px-3.5 py-2 rounded-xl bg-orange-50/50 dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-xs font-semibold uppercase text-slate-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-slate-900 dark:bg-stone-700 text-white font-bold text-xs rounded-xl hover:bg-primary transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Footer Bill & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-orange-100 dark:border-stone-800 bg-orange-50/60 dark:bg-stone-800/60 space-y-4">
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-stone-300 font-semibold">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{currency}{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `${currency}${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Charges (5%)</span>
                  <span>{currency}{taxes}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-{currency}{discount}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-stone-700 text-sm font-extrabold text-slate-900 dark:text-white">
                  <span>Total Payable</span>
                  <span className="text-primary">{currency}{totalPayable}</span>
                </div>
              </div>

              {/* Checkout error */}
              {checkoutError && (
                <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 text-xs font-semibold border border-red-200 dark:border-red-900">
                  {checkoutError}
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="w-full py-3.5 bg-primary hover:bg-secondary text-white font-extrabold text-sm rounded-full shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {checkoutLoading ? (
                  <>
                    <span className="material-icons-round text-lg animate-spin">autorenew</span>
                    <span>Processing...</span>
                  </>
                ) : !isAuthenticated ? (
                  <>
                    <span className="material-icons-round text-lg">login</span>
                    <span>Login to Checkout</span>
                  </>
                ) : (
                  <>
                    <span>Pay with Razorpay ({currency}{totalPayable})</span>
                    <span className="material-icons-round text-lg">arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Order Confirmed Modal (post-payment) */}
      {orderSuccessModal && confirmedOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-stone-900 text-slate-900 dark:text-stone-100 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-orange-100 dark:border-stone-800 text-center space-y-6">

            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
              <span className="material-icons-round">local_pizza</span>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold">Order Confirmed! 🎉</h3>
              <p className="text-xs text-slate-500 dark:text-stone-400">
                Order ID: <strong className="text-slate-800 dark:text-stone-200">
                  #{confirmedOrder._id.slice(-8).toUpperCase()}
                </strong>
              </p>
              <p className="text-xs text-slate-500">
                Payment ID: <span className="font-mono text-xs">{confirmedOrder.razorpayPaymentId}</span>
              </p>
            </div>

            {/* Status Timeline */}
            <div className="p-4 rounded-2xl bg-orange-50/60 dark:bg-stone-800/60 space-y-3 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Live Kitchen Status
              </span>
              <div className="space-y-3 text-xs font-semibold">
                {[
                  { icon: 'local_fire_department', label: 'Order Received' },
                  { icon: 'moped', label: 'In Kitchen' },
                  { icon: 'home', label: 'Sent to Delivery' },
                ].map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex items-center gap-3 ${
                      confirmedOrder.orderStatus === s.label || i === 0
                        ? 'text-emerald-600 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    <span className="material-icons-round text-base">{s.icon}</span>
                    <span>{i + 1}. {s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setOrderSuccessModal(false);
                  onClose();
                  window.location.href = '/orders';
                }}
                className="flex-1 py-2.5 bg-primary text-white font-extrabold text-xs rounded-full shadow-md hover:bg-secondary transition-all"
              >
                Track My Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
