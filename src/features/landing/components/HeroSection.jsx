import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section text-white">
      <h2 className="hero-title">📊 Kelola Sekolah Anda dengan Mudah</h2>
      <p className="hero-subtitle">
        Platform terintegrasi untuk manajemen sekolah berbasis multi-tenant
        dengan fitur lengkap
      </p>
      <div className="hero-buttons">
        <button onClick={() => navigate("/login")} className="btn-primary-hero">
          🚀 Mulai Sekarang
        </button>
        <button className="btn-secondary-hero">📚 Pelajari Lebih Lanjut</button>
      </div>
    </section>
  );
};

export default HeroSection;
