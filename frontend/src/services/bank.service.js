import apiClient from '../utils/axios';

export const bankService = {
  // Get all active banks (client)
  getActiveBanks: async () => {
    const response = await apiClient.get('/client/banks');
    return response;
  },

  // Get bank by ID (client)
  getBankById: async (id) => {
    const response = await apiClient.get(`/client/banks/${id}`);
    return response;
  },

  // Admin: Get all banks (including inactive)
  getAllBanks: async () => {
    const response = await apiClient.get('/admin/banks');
    return response;
  },

  // Admin: Get bank by ID
  getBankByIdAdmin: async (id) => {
    const response = await apiClient.get(`/admin/banks/${id}`);
    return response;
  },

  // Admin: Create bank
  createBank: async (bankData) => {
    const response = await apiClient.post('/admin/banks', bankData);
    return response;
  },

  // Admin: Update bank
  updateBank: async (id, bankData) => {
    const response = await apiClient.put(`/admin/banks/${id}`, bankData);
    return response;
  },

  // Admin: Delete bank
  deleteBank: async (id) => {
    const response = await apiClient.delete(`/admin/banks/${id}`);
    return response;
  },
};

