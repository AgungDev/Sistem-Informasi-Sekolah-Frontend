import useAuthStore from "./useAuth";
import authService from "../services/authService";

/**
 * Check if user has specific role
 * @param {string} role - Role name to check
 * @returns {boolean}
 */
export const useHasRole = (role) => {
  const user = useAuthStore((state) => state.user);
  return user?.role === role;
};

/**
 * Check if user has specific permission
 * @param {string|string[]} permission - Permission(s) to check
 * @returns {boolean}
 */
export const useHasPermission = (permission) => {
  const user = useAuthStore((state) => state.user);

  if (Array.isArray(permission)) {
    return permission.some((p) => user?.permissions?.includes(p));
  }

  return user?.permissions?.includes(permission) || false;
};

/**
 * Check if user has any of the specified roles
 * @param {string[]} roles - Role names to check
 * @returns {boolean}
 */
export const useHasAnyRole = (roles) => {
  const user = useAuthStore((state) => state.user);
  return roles.includes(user?.role);
};

/**
 * Check if user is Super Admin
 * @returns {boolean}
 */
export const useIsSuperAdmin = () => {
  return useHasRole("SUPER_ADMIN");
};

/**
 * Check if user is Admin Sekolah
 * @returns {boolean}
 */
export const useIsAdminSekolah = () => {
  return useHasRole("ADMIN_SEKOLAH");
};

/**
 * Check if user is Bendahara
 * @returns {boolean}
 */
export const useIsBendahara = () => {
  return useHasRole("BENDAHARA");
};

/**
 * Check if user is Akuntan
 * @returns {boolean}
 */
export const useIsAkuntan = () => {
  return useHasRole("AKUNTAN");
};

export default {
  useHasRole,
  useHasPermission,
  useHasAnyRole,
  useIsSuperAdmin,
  useIsAdminSekolah,
  useIsBendahara,
  useIsAkuntan,
};
