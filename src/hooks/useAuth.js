import { create } from "zustand";
import authService from "../services/authService";

// Create auth store
const useAuthStore = create((set) => ({
  user: authService.getCurrentUser(),
  isAuthenticated: authService.isAuthenticated(),
  isLoading: false,
  error: null,

  // Login action dengan timeout & error handling
  login: async (email, password) => {
    set({ isLoading: true, error: null });

    try {
      // Create timeout promise - 10 second timeout
      const timeoutPromise = new Promise((_, reject) => {
        const timeoutId = setTimeout(() => {
          reject(new Error("TIMEOUT"));
        }, 10000);

        // Store timeout ID to clear if needed
        reject._timeoutId = timeoutId;
      });

      // Race between login dan timeout
      const loginPromise = authService.loginUser(email, password);
      const result = await Promise.race([loginPromise, timeoutPromise]);

      if (result.success) {
        set({
          user: result.user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return { success: true };
      } else {
        set({
          isLoading: false,
          error: result.error || "Login failed",
        });
        return { success: false, error: result.error };
      }
    } catch (error) {
      // Handle timeout error
      let errorMessage = error.message;
      if (error.message === "TIMEOUT") {
        errorMessage =
          "Request timeout - Backend tidak merespons dalam 10 detik. Periksa koneksi atau coba lagi.";
      } else if (!error.message) {
        errorMessage = "Login failed - Terjadi error yang tidak diketahui.";
      }

      set({
        isLoading: false,
        error: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  },

  // Logout action
  logout: () => {
    authService.logoutUser();
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    });
  },

  // Restore user from storage - only run once on app init
  restoreUser: () => {
    const user = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();
    set({ user, isAuthenticated });
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useAuthStore;
