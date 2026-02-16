import apiClient from "./apiService";
import { handleApiError } from "../utils/errorHandler";

/**
 * Login user dengan timeout protection
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} Login result dengan success/error
 */
export const loginUser = async (email, password) => {
  try {
    // Validasi input
    if (!email || !password) {
      return {
        success: false,
        error: "Email dan password harus diisi",
      };
    }

    // Create timeout promise
    const timeoutPromise = new Promise(
      (_, reject) => setTimeout(() => reject(new Error("TIMEOUT")), 10000), // 10 second timeout
    );

    // Mock login dengan timeout protection
    const loginPromise = (async () => {
      // DEMO: Mock login untuk development tanpa backend
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Mock response
      const mockUser = {
        id: "user_123",
        name: "Admin Sekolah",
        email: email,
        role: "ADMIN_SEKOLAH",
        tenant_id: "tenant_456",
        permissions: ["view_arkas", "view_audit_log", "manage_users"],
      };

      const mockTokens = {
        access_token: "mock_token_" + Math.random().toString(36).substr(2, 9),
        refresh_token:
          "mock_refresh_" + Math.random().toString(36).substr(2, 9),
      };

      // Store tokens & user
      localStorage.setItem("access_token", mockTokens.access_token);
      localStorage.setItem("refresh_token", mockTokens.refresh_token);
      localStorage.setItem("user", JSON.stringify(mockUser));

      return {
        success: true,
        user: mockUser,
        access_token: mockTokens.access_token,
      };

      // UNCOMMENT UNTUK REAL BACKEND:
      /*
      const response = await apiClient.post("/auth/login", {
        email,
        password,
      });

      const { access_token, refresh_token, user } = response.data;
      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token);
      localStorage.setItem("user", JSON.stringify(user));

      return {
        success: true,
        user,
        access_token,
      };
      */
    })();

    // Race between login dan timeout
    const result = await Promise.race([loginPromise, timeoutPromise]);
    return result;
  } catch (error) {
    // Handle timeout
    if (error.message === "TIMEOUT") {
      return {
        success: false,
        error:
          "Request timeout - Backend tidak merespons. Periksa koneksi atau coba lagi.",
      };
    }

    // Handle API error
    if (error.response) {
      return {
        success: false,
        error: handleApiError(error),
      };
    }

    // Handle network error
    return {
      success: false,
      error: error.message || "Login failed - Periksa koneksi internet Anda.",
    };
  }
};

/**
 * Logout user
 */
export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
};

/**
 * Get current user
 * @returns {object|null}
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

/**
 * Get current access token
 * @returns {string|null}
 */
export const getAccessToken = () => {
  return localStorage.getItem("access_token");
};

/**
 * Check if user has specific role
 * @param {string} role - Role to check
 * @returns {boolean}
 */
export const hasRole = (role) => {
  const user = getCurrentUser();
  return user?.role === role;
};

/**
 * Check if user has specific permission
 * @param {string} permission - Permission to check
 * @returns {boolean}
 */
export const hasPermission = (permission) => {
  const user = getCurrentUser();
  return user?.permissions?.includes(permission) || false;
};

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return !!getAccessToken() && !!getCurrentUser();
};

export default {
  loginUser,
  logoutUser,
  getCurrentUser,
  getAccessToken,
  hasRole,
  hasPermission,
  isAuthenticated,
};
