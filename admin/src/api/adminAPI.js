/**
 * Admin API
 * API calls for admin operations
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const adminClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add auth token to requests
adminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const adminAPI = {
  // Dashboard
  getDashboardStats: () => adminClient.get('/admin/dashboard'),

  // Users
  getAllUsers: (params) => adminClient.get('/admin/users', { params }),
  blockUser: (userId) => adminClient.patch(`/admin/users/${userId}/block`),
  unblockUser: (userId) => adminClient.patch(`/admin/users/${userId}/unblock`),

  // Chefs
  getAllChefs: (params) => adminClient.get('/admin/chefs', { params }),
  approveChef: (chefId) => adminClient.patch(`/admin/chefs/${chefId}/approve`),
  rejectChef: (chefId, reason) => adminClient.patch(`/admin/chefs/${chefId}/reject`, { reason }),

  // Bookings
  getAllBookings: (params) => adminClient.get('/admin/bookings', { params }),

  // Payments
  getAllPayments: (params) => adminClient.get('/admin/payments', { params }),
  refundPayment: (paymentId, reason) => adminClient.post(`/admin/payments/${paymentId}/refund`, { reason }),
};

export default adminAPI;
