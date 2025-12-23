import apiClient from '../utils/axios';

export const userService = {
  // Admin: Get all users
  getAllUsers: async (params = {}) => {
    const response = await apiClient.get('/admin/users', { params });
    return response;
  },

  // Admin: Get user by ID
  getUserById: async (id) => {
    const response = await apiClient.get(`/admin/users/${id}`);
    return response;
  },

  // Admin: Create user
  createUser: async (userData) => {
    const response = await apiClient.post('/admin/users', userData);
    return response;
  },

  // Admin: Update user
  updateUser: async (id, userData) => {
    const response = await apiClient.put(`/admin/users/${id}`, userData);
    return response;
  },

  // Admin: Delete user
  deleteUser: async (id) => {
    const response = await apiClient.delete(`/admin/users/${id}`);
    return response;
  },

  // Admin: Toggle user status (activate/deactivate)
  toggleUserStatus: async (id) => {
    const response = await apiClient.patch(`/admin/users/${id}/toggle-status`);
    return response;
  },
};

