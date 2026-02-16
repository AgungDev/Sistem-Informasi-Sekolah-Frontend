const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h4 className="feature-title">{title}</h4>
      <p className="feature-description">{description}</p>
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: "🔐",
      title: "Keamanan Tinggi",
      description:
        "JWT authentication dengan refresh token untuk keamanan maksimal",
    },
    {
      icon: "👥",
      title: "Multi-Tenant",
      description: "Support multiple sekolah dalam satu platform",
    },
    {
      icon: "🎯",
      title: "Role-Based Access",
      description: "Kontrol akses berbasis role dan permission",
    },
    {
      icon: "💰",
      title: "ARKAS",
      description: "Sistem arsip keuangan terintegrasi",
    },
    {
      icon: "📊",
      title: "Dashboard",
      description: "Dashboard interaktif untuk monitoring real-time",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Kompatibel dengan semua perangkat (desktop, tablet, mobile)",
    },
  ];

  return (
    <section className="features-section">
      <h3 className="section-title">✨ Fitur Unggulan</h3>
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
