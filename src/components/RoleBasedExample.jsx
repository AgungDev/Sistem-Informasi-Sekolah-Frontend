/**
 * Example component showing how to use role-based rendering
 *
 * This demonstrates:
 * - Conditional rendering based on user role
 * - Conditional rendering based on permissions
 * - Using custom role hooks
 */

import {
  useHasRole,
  useHasPermission,
  useIsSuperAdmin,
} from "../hooks/useRoles";
import useAuthStore from "../hooks/useAuth";

const RoleBasedExample = () => {
  const { user } = useAuthStore();
  const isSuperAdmin = useIsSuperAdmin();
  const isAdminSekolah = useHasRole("ADMIN_SEKOLAH");
  const canViewArkas = useHasPermission("view_arkas");
  const canManageArkas = useHasPermission("manage_arkas");

  return (
    <div>
      <h3>Role-Based Rendering Examples</h3>

      {/* Example 1: Show only to Super Admin */}
      {isSuperAdmin && (
        <div
          style={{
            padding: "1rem",
            backgroundColor: "#fff3cd",
            marginBottom: "1rem",
          }}
        >
          <h4>👑 Super Admin Panel</h4>
          <p>This section is only visible to Super Admin users.</p>
          <button>Manage All Tenants</button>
        </div>
      )}

      {/* Example 2: Show only to Admin Sekolah */}
      {isAdminSekolah && (
        <div
          style={{
            padding: "1rem",
            backgroundColor: "#d1ecf1",
            marginBottom: "1rem",
          }}
        >
          <h4>🏢 Admin Sekolah Panel</h4>
          <p>This section is only visible to Admin Sekolah users.</p>
          <button>Manage School Users</button>
        </div>
      )}

      {/* Example 3: Show based on permission */}
      {canViewArkas && (
        <div
          style={{
            padding: "1rem",
            backgroundColor: "#d4edda",
            marginBottom: "1rem",
          }}
        >
          <h4>💰 ARKAS Access</h4>
          <p>You have permission to view ARKAS.</p>

          {/* Show manage button only if user has manage permission */}
          {canManageArkas && (
            <div style={{ marginTop: "0.5rem" }}>
              <button>Manage ARKAS</button>
            </div>
          )}
        </div>
      )}

      {/* Example 4: Show content based on multiple conditions */}
      {user?.role === "BENDAHARA" || user?.role === "AKUNTAN" ? (
        <div
          style={{
            padding: "1rem",
            backgroundColor: "#f8d7da",
            marginBottom: "1rem",
          }}
        >
          <h4>📊 Finance Dashboard</h4>
          <p>As a financial staff, you have access to financial reports.</p>
        </div>
      ) : null}

      {/* Example 5: Current user info */}
      <div style={{ padding: "1rem", backgroundColor: "#e7e7e7" }}>
        <h4>Current User Info</h4>
        <ul>
          <li>Name: {user?.name}</li>
          <li>Email: {user?.email}</li>
          <li>Role: {user?.role}</li>
          <li>
            Permissions:{" "}
            {user?.permissions?.length > 0
              ? user.permissions.join(", ")
              : "None"}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default RoleBasedExample;
