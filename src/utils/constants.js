/**
 * Application Constants
 */

// API Routes
export const API_ROUTES = {
  AUTH_LOGIN: "/auth/login",
  AUTH_REFRESH: "/auth/refresh",
  AUTH_LOGOUT: "/auth/logout",
  USER_ME: "/users/me",
  ARKAS_LAPORAN: "/arkas/laporan",
  ARKAS_TRANSAKSI: "/arkas/transaksi",
};

// User Roles
export const USER_ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN_SEKOLAH: "ADMIN_SEKOLAH",
  BENDAHARA: "BENDAHARA",
  AKUNTAN: "AKUNTAN",
  GURU: "GURU",
  SISWA: "SISWA",
};

// Permissions
export const PERMISSIONS = {
  VIEW_ARKAS: "view_arkas",
  MANAGE_ARKAS: "manage_arkas",
  VIEW_AUDIT_LOG: "view_audit_log",
  MANAGE_USERS: "manage_users",
  MANAGE_TENANTS: "manage_tenants",
  VIEW_REPORTS: "view_reports",
  CREATE_REPORTS: "create_reports",
  DELETE_REPORTS: "delete_reports",
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};

// App Pages
export const PAGES = {
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  ARKAS: "/arkas",
  UNAUTHORIZED: "/unauthorized",
};

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
  TENANT_ID: "tenant_id",
};

// Messages
export const MESSAGES = {
  LOGIN_SUCCESS: "Login berhasil",
  LOGIN_FAILED: "Login gagal",
  LOGOUT_SUCCESS: "Logout berhasil",
  UNAUTHORIZED: "Anda tidak memiliki akses",
  SESSION_EXPIRED: "Sesi Anda sudah berakhir. Silakan login lagi.",
  ERROR_LOADING_DATA: "Gagal memuat data",
};

export default {
  API_ROUTES,
  USER_ROLES,
  PERMISSIONS,
  HTTP_STATUS,
  PAGES,
  STORAGE_KEYS,
  MESSAGES,
};
