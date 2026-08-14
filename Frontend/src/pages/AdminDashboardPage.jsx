import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  getAllOrders,
  updateOrderStatus,
  getAllInventory,
  updateInventoryStock,
  updateInventoryThreshold,
  getAdminMe,
} from '../api/admin';

const STATUS_OPTIONS = ['Order Received', 'In Kitchen', 'Sent to Delivery'];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(() => {
    try { return JSON.parse(localStorage.getItem('adminUser')); } catch { return null; }
  });
  const [activeTab, setActiveTab] = useState('orders');

  // Orders state
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState('');
  const [statusUpdating, setStatusUpdating] = useState({});

  // Inventory state
  const [inventory, setInventory] = useState([]);
  const [invLoading, setInvLoading] = useState(false);
  const [invError, setInvError] = useState('');
  const [editingStock, setEditingStock] = useState({});
  const [editingThreshold, setEditingThreshold] = useState({});
  const [invSaving, setInvSaving] = useState({});

  // Verify admin token on mount
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await getAdminMe();
        setAdmin(res.data.admin);
      } catch {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login', { replace: true });
      }
    };
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin/login', { replace: true });
    } else {
      checkAdmin();
    }
  }, [navigate]);

  // Fetch orders
  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);
    setOrdersError('');
    try {
      const res = await getAllOrders();
      setOrders(res.data.data);
    } catch {
      setOrdersError('Failed to load orders.');
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  // Fetch inventory
  const fetchInventory = useCallback(async () => {
    setInvLoading(true);
    setInvError('');
    try {
      const res = await getAllInventory();
      setInventory(res.data.data);
    } catch {
      setInvError('Failed to load inventory.');
    } finally {
      setInvLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    if (activeTab === 'inventory') fetchInventory();
  }, [activeTab, fetchInventory]);

  const handleStatusChange = async (orderId, newStatus) => {
    setStatusUpdating((prev) => ({ ...prev, [orderId]: true }));
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus } : o))
      );
    } catch {
      alert('Failed to update order status. Please try again.');
    } finally {
      setStatusUpdating((prev) => ({ ...prev, [orderId]: false }));
    }
  };

  const handleStockSave = async (itemId) => {
    const val = editingStock[itemId];
    if (val === undefined || val === '') return;
    setInvSaving((prev) => ({ ...prev, [itemId]: true }));
    try {
      await updateInventoryStock(itemId, Number(val));
      setInventory((prev) =>
        prev.map((i) => (i._id === itemId ? { ...i, stockQuantity: Number(val) } : i))
      );
      setEditingStock((prev) => { const n = { ...prev }; delete n[itemId]; return n; });
    } catch {
      alert('Failed to update stock.');
    } finally {
      setInvSaving((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  const handleThresholdSave = async (itemId) => {
    const val = editingThreshold[itemId];
    if (val === undefined || val === '') return;
    setInvSaving((prev) => ({ ...prev, [`t-${itemId}`]: true }));
    try {
      await updateInventoryThreshold(itemId, Number(val));
      setInventory((prev) =>
        prev.map((i) => (i._id === itemId ? { ...i, lowStockThreshold: Number(val) } : i))
      );
      setEditingThreshold((prev) => { const n = { ...prev }; delete n[itemId]; return n; });
    } catch {
      alert('Failed to update threshold.');
    } finally {
      setInvSaving((prev) => ({ ...prev, [`t-${itemId}`]: false }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login', { replace: true });
  };

  // Group inventory by category
  const grouped = inventory.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">

      {/* Top Nav */}
      <div className="sticky top-0 z-50 bg-stone-900 border-b border-stone-800 px-4 sm:px-6 h-16 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <span className="material-icons-round text-primary text-2xl">local_pizza</span>
          <div>
            <p className="font-display font-bold text-white text-sm">Pizza App Admin</p>
            {admin && <p className="text-[10px] text-stone-400">{admin.name} · {admin.email}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/" target="_blank" className="text-xs text-stone-400 hover:text-stone-200 font-semibold">
            Customer Site ↗
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-stone-400 hover:text-red-400 border border-stone-700 hover:border-red-700 rounded-full transition-all"
          >
            <span className="material-icons-round text-sm">logout</span>
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">

        {/* Tab Bar */}
        <div className="flex gap-2 bg-stone-900 p-1.5 rounded-2xl w-fit border border-stone-800">
          {[
            { id: 'orders', icon: 'receipt_long', label: 'Orders' },
            { id: 'inventory', icon: 'inventory_2', label: 'Inventory' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span className="material-icons-round text-base">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── ORDERS TAB ── */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">All Orders</h2>
              <button
                onClick={fetchOrders}
                className="flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-stone-200 border border-stone-700 px-3 py-1.5 rounded-full transition-all"
              >
                <span className="material-icons-round text-sm">refresh</span>
                Refresh
              </button>
            </div>

            {ordersLoading && (
              <div className="text-center py-16">
                <span className="material-icons-round text-primary text-5xl animate-spin">autorenew</span>
              </div>
            )}
            {ordersError && (
              <div className="p-4 bg-red-950/60 border border-red-900 rounded-2xl text-red-400 text-sm">{ordersError}</div>
            )}

            {!ordersLoading && orders.length === 0 && (
              <div className="text-center py-16 bg-stone-900 rounded-3xl border border-stone-800">
                <span className="material-icons-round text-5xl text-stone-700">receipt_long</span>
                <p className="text-stone-400 mt-3">No orders yet.</p>
              </div>
            )}

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-stone-900 rounded-3xl p-5 border border-stone-800 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Order ID</p>
                      <p className="font-mono text-sm font-bold text-stone-200">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        {order.user?.name} · {order.user?.email}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        {new Date(order.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-display text-lg font-extrabold text-primary">₹{order.totalAmount}</p>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        order.paymentStatus === 'paid'
                          ? 'bg-emerald-900 text-emerald-300'
                          : 'bg-amber-900/50 text-amber-300'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="text-xs text-stone-400 space-y-1">
                    {order.items.map((item, i) => (
                      <p key={i}>
                        {item.pizzaName || (item.type === 'custom' ? `Custom (${item.base})` : 'Pizza')}
                        {item.quantity > 1 && ` ×${item.quantity}`} — ₹{item.price * item.quantity}
                      </p>
                    ))}
                  </div>

                  {/* Status Selector */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-800">
                    <span className="text-xs font-bold text-stone-400">Status:</span>
                    <div className="flex gap-2 flex-wrap">
                      {STATUS_OPTIONS.map((s) => (
                        <button
                          key={s}
                          disabled={statusUpdating[order._id]}
                          onClick={() => handleStatusChange(order._id, s)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            order.orderStatus === s
                              ? 'bg-primary border-primary text-white'
                              : 'border-stone-700 text-stone-400 hover:border-primary hover:text-primary'
                          } disabled:opacity-50`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {statusUpdating[order._id] && (
                      <span className="material-icons-round text-primary text-sm animate-spin">autorenew</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── INVENTORY TAB ── */}
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">Inventory Management</h2>
              <button
                onClick={fetchInventory}
                className="flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-stone-200 border border-stone-700 px-3 py-1.5 rounded-full transition-all"
              >
                <span className="material-icons-round text-sm">refresh</span>
                Refresh
              </button>
            </div>

            {invLoading && (
              <div className="text-center py-16">
                <span className="material-icons-round text-primary text-5xl animate-spin">autorenew</span>
              </div>
            )}
            {invError && (
              <div className="p-4 bg-red-950/60 border border-red-900 rounded-2xl text-red-400 text-sm">{invError}</div>
            )}

            {!invLoading && Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="space-y-3">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="h-px flex-1 bg-stone-800" />
                  {category}s
                  <span className="h-px flex-1 bg-stone-800" />
                </h3>

                <div className="bg-stone-900 rounded-3xl border border-stone-800 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-stone-800 text-stone-400 text-xs">
                        <th className="text-left px-5 py-3 font-bold">Item</th>
                        <th className="text-center px-4 py-3 font-bold">Stock</th>
                        <th className="text-center px-4 py-3 font-bold">Threshold</th>
                        <th className="text-center px-4 py-3 font-bold">Status</th>
                        <th className="text-right px-5 py-3 font-bold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => {
                        const isLow = item.stockQuantity < item.lowStockThreshold;
                        const stockVal = editingStock[item._id] !== undefined ? editingStock[item._id] : item.stockQuantity;
                        const threshVal = editingThreshold[item._id] !== undefined ? editingThreshold[item._id] : item.lowStockThreshold;
                        return (
                          <tr key={item._id} className="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors">
                            <td className="px-5 py-3 font-semibold text-stone-200">{item.name}</td>

                            {/* Stock quantity (inline edit) */}
                            <td className="px-4 py-3 text-center">
                              <input
                                type="number"
                                min="0"
                                value={stockVal}
                                onChange={(e) => setEditingStock((prev) => ({ ...prev, [item._id]: e.target.value }))}
                                className="w-20 text-center bg-stone-800 border border-stone-700 rounded-lg px-2 py-1 text-sm font-bold text-stone-100 focus:outline-none focus:ring-1 focus:ring-primary"
                              />
                              <span className="ml-1 text-xs text-stone-500">{item.unit}</span>
                            </td>

                            {/* Threshold (inline edit) */}
                            <td className="px-4 py-3 text-center">
                              <input
                                type="number"
                                min="0"
                                value={threshVal}
                                onChange={(e) => setEditingThreshold((prev) => ({ ...prev, [item._id]: e.target.value }))}
                                className="w-20 text-center bg-stone-800 border border-stone-700 rounded-lg px-2 py-1 text-sm font-bold text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-500"
                              />
                            </td>

                            {/* Status badge */}
                            <td className="px-4 py-3 text-center">
                              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                isLow
                                  ? 'bg-red-900/60 text-red-300'
                                  : 'bg-emerald-900/60 text-emerald-300'
                              }`}>
                                {isLow ? '⚠ Low Stock' : '✓ OK'}
                              </span>
                            </td>

                            {/* Save buttons */}
                            <td className="px-5 py-3 text-right space-x-2">
                              <button
                                onClick={() => handleStockSave(item._id)}
                                disabled={invSaving[item._id]}
                                className="px-3 py-1.5 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-lg transition-all disabled:opacity-50"
                              >
                                {invSaving[item._id] ? '...' : 'Stock ✓'}
                              </button>
                              <button
                                onClick={() => handleThresholdSave(item._id)}
                                disabled={invSaving[`t-${item._id}`]}
                                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg transition-all disabled:opacity-50"
                              >
                                {invSaving[`t-${item._id}`] ? '...' : 'Threshold ✓'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
