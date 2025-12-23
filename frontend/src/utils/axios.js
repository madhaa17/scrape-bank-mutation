import axios from "axios";

// Base URL dari environment variable atau default
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 120000, // 120 seconds (2 minutes) for scraping operations
});

// Request interceptor - tambahkan token ke setiap request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle error responses
apiClient.interceptors.response.use(
  (response) => {
    // Return response data langsung jika format { success, data, message }
    // Axios wrap response di response.data, jadi kita return response.data
    if (response.data && typeof response.data === "object") {
      return response.data;
    }
    // Fallback: return full response jika format berbeda
    return response.data || response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized - token expired atau invalid
    if (error.response?.status === 401) {
      // Cek apakah ini bukan request login/register
      if (
        !originalRequest.url.includes("/auth/login") &&
        !originalRequest.url.includes("/auth/register")
      ) {
        // Coba refresh token jika ada refreshToken
        const refreshToken = localStorage.getItem("refreshToken");

        if (refreshToken && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const response = await axios.post(
              `${API_BASE_URL}/auth/refresh-token`,
              {
                refreshToken: refreshToken,
              }
            );

            const { token: newToken } = response.data.data || response.data;

            if (newToken) {
              localStorage.setItem("token", newToken);
              originalRequest.headers.Authorization = `Bearer ${newToken}`;

              // Retry original request dengan token baru
              return apiClient(originalRequest);
            }
          } catch (refreshError) {
            // Refresh token gagal, logout user
            localStorage.removeItem("token");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            // Redirect ke login jika di browser
            if (window.location.pathname !== "/login") {
              window.location.href = "/login";
            }

            return Promise.reject(refreshError);
          }
        } else {
          // Tidak ada refreshToken atau sudah retry, logout
          localStorage.removeItem("token");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");

          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
        }
      }
    }

    // Handle 403 Forbidden - tidak punya akses
    if (error.response?.status === 403) {
      const errorMessage = error.response?.data?.message || "Access forbidden";
      console.error("403 Forbidden:", errorMessage);
      // Bisa tambahkan toast notification di sini
    }

    // Handle network errors
    if (!error.response) {
      console.error("Network Error:", error.message);
      // Bisa tambahkan toast notification di sini
    }

    // Return error response dengan format yang konsisten
    const errorResponse = {
      success: false,
      message:
        error.response?.data?.message || error.message || "An error occurred",
      status: error.response?.status,
      data: error.response?.data?.data || null,
    };

    return Promise.reject(errorResponse);
  }
);

export default apiClient;
