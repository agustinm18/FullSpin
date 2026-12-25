// The two ways to play. onStart gets true for a speed run.
export default function StartButtons({ label, onStart }) {
  return (
    <div className="starts">
      <button className="start" onClick={() => onStart(false)}>
        {label}
      </button>
      <button className="start speed" onClick={() => onStart(true)}>
        Speed run
        <small>No pages</small>
      </button>
    </div>
  );
}
