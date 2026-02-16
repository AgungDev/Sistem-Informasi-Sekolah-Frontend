import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "https://api.myprogram.com";

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // 5 second timeout to prevent hanging
});

// Token management
let accessToken = localStorage.getItem("access_token");
let refreshToken = localStorage.getItem("refresh_token");

// Request interceptor - Add Authorization header
apiClient.interceptors.request.use(
  (config) => {
    accessToken = localStorage.getItem("access_token");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor - Handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Don't retry on network errors or timeouts
    if (!error.response) {
      return Promise.reject(error);
    }

    const originalRequest = error.config;

    // If error is 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      refreshToken = localStorage.getItem("refresh_token");

      if (refreshToken) {
        try {
          // Request new access token using refresh token
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const newAccessToken = response.data.access_token;
          localStorage.setItem("access_token", newAccessToken);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          // Refresh failed - clear tokens
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
