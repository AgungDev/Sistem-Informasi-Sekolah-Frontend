const StepCard = ({ step, title, description }) => {
  return (
    <div className="step-item">
      <div className="step-number">{step}</div>
      <h4 className="step-title">{title}</h4>
      <p className="step-description">{description}</p>
    </div>
  );
};

const HowItWorksSection = () => {
  const steps = [
    {
      step: "1",
      title: "Login ke Aplikasi",
      description: "Masukkan email dan password Anda untuk mengakses sistem",
    },
    {
      step: "2",
      title: "Kelola Data",
      description: "Kelola data sekolah, pengguna, dan keuangan dari dashboard",
    },
    {
      step: "3",
      title: "Monitor & Lapor",
      description: "Pantau aktivitas dan buat laporan sesuai kebutuhan",
    },
    {
      step: "4",
      title: "Keputusan Cepat",
      description: "Buat keputusan berdasarkan data real-time yang akurat",
    },
  ];

  return (
    <section className="how-it-works">
      <h3 className="section-title">🔄 Cara Kerja</h3>
      <div className="steps-grid">
        {steps.map((step, index) => (
          <StepCard
            key={index}
            step={step.step}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;
