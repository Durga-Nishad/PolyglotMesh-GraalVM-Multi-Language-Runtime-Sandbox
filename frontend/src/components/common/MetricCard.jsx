import './MetricCard.css';

/** One number with a plain label. tone: neutral | good | warn | bad */
export default function MetricCard({ label, value, note, tone = 'neutral' }) {
  return (
    <div className={`metric metric--${tone}`}>
      <div className="metric__label">{label}</div>
      <div className="metric__value">{value}</div>
      {note && <div className="metric__note">{note}</div>}
    </div>
  );
}
