import api from './axiosInstance';

export const createOrder = (orderData) =>
  api.post('/orders', orderData);

export const verifyPayment = (orderId, paymentData) =>
  api.post(`/orders/${orderId}/verify-payment`, paymentData);

export const getMyOrders = () =>
  api.get('/orders/my-orders');
