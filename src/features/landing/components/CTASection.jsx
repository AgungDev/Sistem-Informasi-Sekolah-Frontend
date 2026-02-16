import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <h3 className="cta-title">Siap untuk Memulai?</h3>
      <p className="cta-subtitle">
        Kelola sekolah Anda dengan lebih efisien dan efektif
      </p>
      <button onClick={() => navigate("/login")} className="btn-cta">
        Login Sekarang
      </button>
    </section>
  );
};

export default CTASection;
