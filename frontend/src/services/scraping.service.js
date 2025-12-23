import apiClient from '../utils/axios';
import axios from 'axios';

// Create axios instance khusus untuk scraping dengan timeout lebih lama
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const scrapingClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 180000, // 180 seconds (3 minutes) for long-running scraping operations
});

// Add token to scraping requests
scrapingClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response
scrapingClient.interceptors.response.use(
  (response) => {
    if (response.data && typeof response.data === "object") {
      return response.data;
    }
    return response.data || response;
  },
  (error) => {
    const errorResponse = {
      success: false,
      message: error.response?.data?.message || error.message || "An error occurred",
      status: error.response?.status,
      data: error.response?.data?.data || null,
    };
    return Promise.reject(errorResponse);
  }
);

export const scrapingService = {
  // Create scraping session
  createSession: async (bankId) => {
    const response = await apiClient.post('/client/scraping/sessions', {
      bankId,
    });
    return response;
  },

  // Get session details
  getSession: async (sessionId) => {
    const response = await apiClient.get(`/client/scraping/sessions/${sessionId}`);
    return response;
  },

  // Launch browser
  launchBrowser: async (sessionId) => {
    const response = await scrapingClient.post(`/client/scraping/sessions/${sessionId}/launch`);
    return response;
  },

  // Login to bank (username and PIN only) - menggunakan scrapingClient dengan timeout lebih lama
  loginBank: async (sessionId, username, pin) => {
    const response = await scrapingClient.post(`/client/scraping/sessions/${sessionId}/login`, {
      username,
      pin,
    });
    return response;
  },

  // Scrape data - menggunakan scrapingClient dengan timeout lebih lama
  scrapeData: async (sessionId, dateFrom, dateTo) => {
    const response = await scrapingClient.post(`/client/scraping/sessions/${sessionId}/scrape`, {
      dateFrom,
      dateTo,
    });
    return response;
  },

  // Perform mutation
  performMutation: async (sessionId, mutationData) => {
    const response = await apiClient.post(`/client/scraping/sessions/${sessionId}/mutation`, mutationData);
    return response;
  },
};

