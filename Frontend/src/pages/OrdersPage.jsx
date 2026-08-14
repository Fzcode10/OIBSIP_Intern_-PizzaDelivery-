import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { getMyOrders } from '../api/orders';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

const STATUS_STAGES = ['Order Received', 'In Kitchen', 'Sent to Delivery'];
const STATUS_ICONS = ['receipt_long', 'local_fire_department', 'moped'];
const STATUS_COLORS = ['text-amber-500', 'text-orange-500', 'text-emerald-600'];

export default function OrdersPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = useCallback(async () => {
    try {
      const res = await getMyOrders();
      setOrders(res.data.data);
    } catch {
      setError('Could not load your orders. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/', { replace: true });
      return;
    }
    fetchOrders();

    // ── Socket.IO: join user's private room and listen for order updates ──
    const socket = io(API_BASE, { transports: ['websocket'] });

    socket.on('connect', () => {
      // Join room identified by our userId
      socket.emit('join', user._id || user.id);
    });

    socket.on('order:status-updated', ({ orderId, orderStatus }) => {
      // Update the matching order's status in local state without a full refetch
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId ? { ...o, orderStatus } : o
        )
      );
    });

    return () => socket.disconnect();
  }, [isAuthenticated, navigate, user, fetchOrders]);

  if (!isAuthenticated) return null;

  const getStageIndex = (status) => STATUS_STAGES.indexOf(status);

  return (
    <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#1A1412] py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">My Orders</h1>
            <p className="text-sm text-slate-500 dark:text-stone-400 mt-1">Live order tracking — updates in real time</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <span className="material-icons-round text-sm">home</span>
            Back to Menu
          </Link>
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2 rounded-full w-fit border border-emerald-200 dark:border-emerald-900">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Connected — status updates are live via Socket.IO
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 space-y-3">
            <span className="material-icons-round text-primary text-5xl animate-spin">autorenew</span>
            <p className="text-slate-500">Loading your orders...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 text-red-600 text-sm font-semibold">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && orders.length === 0 && (
          <div className="text-center py-16 space-y-4 bg-white dark:bg-stone-900 rounded-3xl border border-orange-100 dark:border-stone-800">
            <span className="material-icons-round text-5xl text-slate-300 dark:text-stone-700">receipt_long</span>
            <h3 className="font-display text-xl font-bold text-slate-700 dark:text-stone-300">No orders yet</h3>
            <p className="text-xs text-slate-500">Head back to the menu and place your first order!</p>
            <Link
              to="/"
              className="inline-block px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-full hover:bg-secondary transition-all"
            >
              Browse Menu
            </Link>
          </div>
        )}

        {/* Orders List */}
        {!loading && orders.map((order) => {
          const stageIndex = getStageIndex(order.orderStatus);
          return (
            <div
              key={order._id}
              className="bg-white dark:bg-stone-900 rounded-3xl p-5 border border-orange-100 dark:border-stone-800 shadow-md space-y-4"
            >
              {/* Order Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Order ID</p>
                  <p className="font-bold text-sm text-slate-800 dark:text-stone-200 font-mono">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric',
                      hour: '2-digit', minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                      order.paymentStatus === 'paid'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                        : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
                    }`}
                  >
                    <span className="material-icons-round text-xs">
                      {order.paymentStatus === 'paid' ? 'check_circle' : 'pending'}
                    </span>
                    {order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                  <p className="font-display text-lg font-extrabold text-primary mt-1">
                    ₹{order.totalAmount}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-1.5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-slate-600 dark:text-stone-300">
                    <span className="font-semibold">
                      {item.pizzaName || (item.type === 'custom' ? `Custom (${item.base})` : 'Pizza')}
                      {item.quantity > 1 && <span className="text-slate-400"> ×{item.quantity}</span>}
                    </span>
                    <span className="font-bold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Live Status Timeline */}
              <div className="p-4 bg-orange-50/60 dark:bg-stone-800/60 rounded-2xl space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Kitchen Status</p>
                <div className="space-y-2.5">
                  {STATUS_STAGES.map((stage, i) => (
                    <div
                      key={stage}
                      className={`flex items-center gap-3 text-xs font-semibold transition-all ${
                        i <= stageIndex
                          ? `${STATUS_COLORS[i]} font-bold`
                          : 'text-slate-400 dark:text-stone-600'
                      }`}
                    >
                      <span className="material-icons-round text-base">{STATUS_ICONS[i]}</span>
                      <span>{stage}</span>
                      {i === stageIndex && (
                        <span className="ml-auto text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                          Current
                        </span>
                      )}
                      {i < stageIndex && (
                        <span className="ml-auto material-icons-round text-sm text-emerald-500">check_circle</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
