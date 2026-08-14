import api from './axiosInstance';

export const register = (name, email, password) =>
  api.post('/auth/register', { name, email, password });

export const verifyEmail = (token) =>
  api.get(`/auth/verify-email/${token}`);

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const forgotPassword = (email) =>
  api.post('/auth/forgot-password', { email });

export const resetPassword = (token, password) =>
  api.post(`/auth/reset-password/${token}`, { password });

export const getMe = () =>
  api.get('/auth/me');
