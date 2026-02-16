import { Navigate } from "react-router-dom";
import useAuthStore from "../hooks/useAuth";
import "../styles/layout.css";

/**
 * Layout component with navigation
 */
const Layout = ({ children }) => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="layout-container">
      {/* Header/Navbar */}
      <nav className="navbar-custom d-flex justify-content-between align-items-center">
        <h1 className="navbar-brand m-0">Sistem Informasi Sekolah</h1>
        <div className="navbar-user-info">
          <div className="user-info-text">
            <span>👤 {user?.name || "User"}</span>
            <br />
            <small>Role: {user?.role}</small>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      {/* Sidebar + Content */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3 className="px-3 mb-3">Menu</h3>
          <ul className="sidebar-menu">
            <li className="sidebar-item">
              <a href="/dashboard" className="sidebar-link">
                📊 Dashboard
              </a>
            </li>
            {user?.permissions?.includes("view_arkas") && (
              <li className="sidebar-item">
                <a href="/arkas" className="sidebar-link">
                  💰 ARKAS
                </a>
              </li>
            )}
            {user?.permissions?.includes("view_audit_log") && (
              <li className="sidebar-item">
                <a href="/audit-log" className="sidebar-link">
                  📋 Audit Log
                </a>
              </li>
            )}
            {user?.role === "SUPER_ADMIN" && (
              <li className="sidebar-item">
                <a href="/admin" className="sidebar-link">
                  ⚙️ Admin Panel
                </a>
              </li>
            )}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="main-content flex-grow-1">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
