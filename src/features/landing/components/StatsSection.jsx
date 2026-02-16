const StatCard = ({ number, label }) => {
  return (
    <div className="stat-item">
      <div className="stat-number">{number}</div>
      <p className="stat-label">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { number: "15+", label: "Sekolah Terdaftar" },
    { number: "248+", label: "Pengguna Aktif" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <section className="stats-section">
      <h3 className="section-title text-white mb-4">📈 Statistik</h3>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} number={stat.number} label={stat.label} />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
