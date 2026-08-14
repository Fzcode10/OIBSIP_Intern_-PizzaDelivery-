import api from './axiosInstance';

// Amount should be in paise (multiply rupees × 100 before calling)
export const createRazorpayOrder = (amountInPaise, receipt) =>
  api.post('/payments/create-order', { amount: amountInPaise, currency: 'INR', receipt });
