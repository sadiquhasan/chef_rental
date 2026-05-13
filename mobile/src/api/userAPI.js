/**
 * User API
 * Handles user-related API calls
 */

import apiClient from './apiClient';

const userAPI = {
  /**
   * Get user profile
   */
  getProfile: () => {
    return apiClient.get('/users/profile');
  },

  /**
   * Update user profile
   */
  updateProfile: (profileData) => {
    return apiClient.put('/users/profile', profileData);
  },

  /**
   * Add favorite chef
   */
  addFavorite: (chefId) => {
    return apiClient.post('/users/favorites', { chefId });
  },

  /**
   * Remove favorite chef
   */
  removeFavorite: (chefId) => {
    return apiClient.delete(`/users/favorites/${chefId}`);
  },

  /**
   * Add address
   */
  addAddress: (addressData) => {
    return apiClient.post('/users/addresses', addressData);
  },
};

export default userAPI;
