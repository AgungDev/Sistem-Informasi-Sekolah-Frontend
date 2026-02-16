import { cloneElement } from "react";
import { Navigate } from "react-router-dom";
import useAuthStore from "../hooks/useAuth";

/**
 * ProtectedRoute Component
 * Protect routes that require authentication
 */
export const ProtectedRoute = ({
  element,
  requiredRole,
  requiredPermission,
}) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Check if user has required permission
  if (requiredPermission) {
    const permissions = Array.isArray(requiredPermission)
      ? requiredPermission
      : [requiredPermission];

    const hasPermission = permissions.some((p) =>
      user?.permissions?.includes(p),
    );
    if (!hasPermission) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return element;
};

export default ProtectedRoute;
