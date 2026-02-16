import { useNavigate } from "react-router-dom";

const LandingHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="landing-header">
      <div>
        <h1 className="landing-logo">🏫 Sistem Informasi Sekolah</h1>
        <p className="m-0 small text-white-50">
          Multi-Tenant School Management System
        </p>
      </div>
      <button onClick={() => navigate("/login")} className="btn-landing-login">
        Login
      </button>
    </header>
  );
};

export default LandingHeader;
