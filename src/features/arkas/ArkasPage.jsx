import useAuthStore from "../../hooks/useAuth";
import Layout from "../../components/Layout";

const ArkasPage = () => {
  const { user } = useAuthStore();

  return (
    <Layout>
      <div>
        <h2>💰 ARKAS - Sistem Arsip Keuangan</h2>
        <p style={{ marginTop: "1rem", color: "#7f8c8d" }}>
          Kelola data keuangan dan arsip keuangan sekolah
        </p>

        {/* ARKAS Overview */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginTop: "2rem",
          }}
        >
          <ArkasCard
            title="Total Transaksi"
            value="1,250"
            icon="📝"
            color="#3498db"
          />
          <ArkasCard
            title="Total Penerimaan"
            value="Rp 50.000.000"
            icon="📥"
            color="#2ecc71"
          />
          <ArkasCard
            title="Total Pengeluaran"
            value="Rp 30.000.000"
            icon="📤"
            color="#e74c3c"
          />
          <ArkasCard
            title="Saldo"
            value="Rp 20.000.000"
            icon="💎"
            color="#f39c12"
          />
        </div>

        {/* Features */}
        <div style={{ marginTop: "3rem" }}>
          <h3>📋 Menu ARKAS</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
              marginTop: "1rem",
            }}
          >
            <MenuButton title="📊 Laporan Keuangan" href="/arkas/laporan" />
            <MenuButton title="💸 Transaksi" href="/arkas/transaksi" />
            <MenuButton title="📦 Arsip" href="/arkas/arsip" />
            <MenuButton title="👥 Pengguna ARKAS" href="/arkas/pengguna" />
          </div>
        </div>

        {/* Access Info */}
        <div
          style={{
            marginTop: "3rem",
            backgroundColor: "#d5f4e6",
            padding: "1.5rem",
            borderRadius: "8px",
            borderLeft: "4px solid #27ae60",
          }}
        >
          <h4 style={{ margin: "0 0 1rem 0", color: "#27ae60" }}>
            ✅ Akses ARKAS
          </h4>
          <p style={{ margin: 0, color: "#27ae60" }}>
            Role {user?.role} memiliki akses ke fitur ARKAS
          </p>
        </div>
      </div>
    </Layout>
  );
};

/**
 * ARKAS Card Component
 */
const ArkasCard = ({ title, value, icon, color }) => {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{icon}</div>
      <p
        style={{
          color: "#7f8c8d",
          fontSize: "0.875rem",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </p>
      <h3 style={{ margin: 0, color }}>{value}</h3>
    </div>
  );
};

/**
 * Menu Button Component
 */
const MenuButton = ({ title, href }) => {
  return (
    <a
      href={href}
      style={{
        backgroundColor: "white",
        padding: "1.5rem",
        borderRadius: "8px",
        textAlign: "center",
        textDecoration: "none",
        color: "#2c3e50",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "translateY(-4px)";
        e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "translateY(0)";
        e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      }}
    >
      {title}
    </a>
  );
};

export default ArkasPage;
