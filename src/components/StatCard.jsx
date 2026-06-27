import './StatCard.css';

function StatCard({ label, value, accent, barColor }) {
  return (
    <div className="stat-card">
      <div className="stat-card__label">{label}</div>
      <div className="stat-card__value" style={{ color: accent }}>
        {value}
      </div>
      <div className="stat-card__bar" style={{ background: barColor || accent }} />
    </div>
  );
}

export default StatCard;