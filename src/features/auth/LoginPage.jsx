import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../hooks/useAuth";
import "../../styles/login.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error, isAuthenticated } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  // Jika sudah login, redirect ke dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!email || !password) {
      setLocalError("Email dan password harus diisi");
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setLocalError(result.error);
    }
  };

  return (
    <div className="login-container">
      {/* Back button */}
      <button onClick={() => navigate("/")} className="btn-back">
        ← Back
      </button>

      <div className="login-card">
        <h2 className="login-title">🔐 Login</h2>
        <p className="text-center text-muted mb-4">
          Sistem Informasi Sekolah Multi-Tenant
        </p>

        {(error || localError) && (
          <div className="error-box">
            <strong>⚠️ Error:</strong> {error || localError}
          </div>
        )}

        {isLoading && (
          <div className="loading-box">
            <div>⏳ Logging in...</div>
            <small>(Timeout dalam 10 detik jika backend tidak merespons)</small>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="form-input"
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-login">
            {isLoading ? "⏳ Logging in... (max 10s)" : "Login"}
          </button>
        </form>

        <div className="alert alert-info mt-4 mb-0">
          <strong>Demo Credentials:</strong>
          <p className="mb-1">Email: admin@sekolah.com</p>
          <p className="mb-0">Password: password123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
