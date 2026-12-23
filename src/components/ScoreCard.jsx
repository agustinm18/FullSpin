export default function ScoreCard({ name, value, max, degrees, color, children }) {
  return (
    <div className="card" tabIndex={0} style={{ "--c": color }}>
      <div className="face">
        <p className="score">
          <span>{name}</span>
          <span>
            <b>{value}</b> of {max}
          </span>
        </p>
        <div className="bar">
          <div style={{ width: `${(value / max) * 100}%` }} />
        </div>
        <p className="note">
          <span>{children}</span>
          <b>{degrees}°</b>
        </p>
      </div>
    </div>
  );
}
