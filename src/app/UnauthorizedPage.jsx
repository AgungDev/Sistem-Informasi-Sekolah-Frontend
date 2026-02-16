import { useNavigate } from "react-router-dom";

const UnauthorizedPage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "3rem",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "500px",
        }}
      >
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🚫</div>
        <h2 style={{ color: "#e74c3c", marginBottom: "1rem" }}>
          Akses Ditolak
        </h2>
        <p style={{ color: "#7f8c8d", marginBottom: "2rem" }}>
          Anda tidak memiliki izin untuk mengakses halaman ini.
        </p>
        <p
          style={{
            color: "#7f8c8d",
            marginBottom: "2rem",
            fontSize: "0.875rem",
          }}
        >
          Hubungi administrator jika Anda merasa ini adalah kesalahan.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "0.75rem 2rem",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "500",
          }}
        >
          Kembali ke Dashboard
        </button>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
