import useAuthStore from "../../hooks/useAuth";
import Layout from "../../components/Layout";
import "../../styles/dashboard.css";

const DashboardPage = () => {
  const { user } = useAuthStore();

  return (
    <Layout>
      <div className="dashboard-container">
        <h2 className="dashboard-title">📊 Dashboard</h2>
        <p className="text-muted">Selamat datang, {user?.name}!</p>

        {/* Dashboard Cards */}
        <div className="cards-grid">
          <DashboardCard
            title="Total Sekolah"
            value="15"
            icon="🏫"
            status="aktif"
          />
          <DashboardCard
            title="Total Pengguna"
            value="248"
            icon="👥"
            status="online"
          />
          <DashboardCard
            title="Status API"
            value="Online"
            icon="✅"
            status="success"
          />
          <DashboardCard
            title="Tenant Aktif"
            value={user?.tenant_id || "N/A"}
            icon="🏢"
            status="info"
          />
        </div>

        {/* Additional Info */}
        <div className="mt-5">
          <h3 className="mb-3">Informasi Pengguna</h3>
          <div className="info-section">
            <table className="info-table">
              <tbody>
                <tr>
                  <td className="fw-bold">Nama:</td>
                  <td>{user?.name}</td>
                </tr>
                <tr>
                  <td className="fw-bold">Email:</td>
                  <td>{user?.email}</td>
                </tr>
                <tr>
                  <td className="fw-bold">Role:</td>
                  <td>{user?.role}</td>
                </tr>
                <tr>
                  <td className="fw-bold">Tenant ID:</td>
                  <td>{user?.tenant_id}</td>
                </tr>
                <tr>
                  <td className="fw-bold">Permissions:</td>
                  <td>{user?.permissions?.join(", ") || "Tidak ada"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

/**
 * Dashboard Card Component
 */
const DashboardCard = ({ title, value, icon, status }) => {
  return (
    <div className="dashboard-card">
      <div className="card-icon">{icon}</div>
      <p className="card-title">{title}</p>
      <h3 className="card-value">{value}</h3>
      <span className={`badge-${status}`}>
        {status === "success"
          ? "Aktif"
          : status === "online"
            ? "Online"
            : status === "info"
              ? "Registered"
              : "Active"}
      </span>
    </div>
  );
};

export default DashboardPage;
