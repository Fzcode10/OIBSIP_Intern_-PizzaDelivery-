import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Separate axios instance for admin — uses admin token from localStorage
const adminApi = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const adminLogin = (email, password) =>
  adminApi.post('/admin/login', { email, password });

export const getAdminMe = () =>
  adminApi.get('/admin/me');

export const getAllOrders = () =>
  adminApi.get('/admin/orders');

export const updateOrderStatus = (orderId, orderStatus) =>
  adminApi.patch(`/admin/orders/${orderId}/status`, { orderStatus });

export const getAllInventory = () =>
  adminApi.get('/admin/inventory');

export const updateInventoryStock = (itemId, stockQuantity) =>
  adminApi.patch(`/admin/inventory/${itemId}`, { stockQuantity });

export const updateInventoryThreshold = (itemId, lowStockThreshold) =>
  adminApi.patch(`/admin/inventory/${itemId}/threshold`, { lowStockThreshold });
