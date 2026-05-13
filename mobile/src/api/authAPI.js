/**
 * Authentication API
 * Handles all auth-related API calls
 */

import apiClient from './apiClient';

const authAPI = {
  /**
   * Register new user
   */
  register: (userData) => {
    return apiClient.post('/auth/register', userData);
  },

  /**
   * Login user
   */
  login: (credentials) => {
    return apiClient.post('/auth/login', credentials);
  },

  /**
   * Refresh access token
   */
  refreshToken: (refreshToken) => {
    return apiClient.post('/auth/refresh-token', { refreshToken });
  },

  /**
   * Forgot password
   */
  forgotPassword: (email) => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  /**
   * Reset password
   */
  resetPassword: (resetToken, newPassword) => {
    return apiClient.post('/auth/reset-password', { resetToken, newPassword });
  },

  /**
   * Logout
   */
  logout: () => {
    return apiClient.post('/auth/logout');
  },
};

export default authAPI;
