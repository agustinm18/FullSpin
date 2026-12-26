import { useEffect, useState } from "react";
import { ROUND_COUNT, ROUND_NAMES, elapsed, pointsSoFar, roundSeconds } from "../lib/game.js";
import { formatTime } from "../lib/scoring.js";
import { stageColor } from "../scene/astronaut.js";

// Holds its own 100 ms ticker, so the rounds don't re-render with the clock.
export default function Hud({ game }) {
  const playing = game.phase === "play";
  const running = playing && game.stoppedAt === null;
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(performance.now()), 100);
    return () => clearInterval(id);
  }, [running]);

  const time = elapsed(game, now);
  // The upgrade still belongs to the question that was just answered.
  const round = game.phase === "upgrade" ? game.round - 1 : game.round;
  const finished = round >= ROUND_COUNT;

  return (
    <div className={game.phase === "launch" ? "hud leaving" : "hud"}>
      <div>
        <span className="label">{!running ? "Paused" : game.speedRun ? "Speed run" : "Time"}</span>
        <span className="clock">{formatTime(time)}</span>
      </div>
      <div className="where">
        <span className="label">{finished ? "All six done" : `Round ${round + 1} of ${ROUND_COUNT}`}</span>
        <span className="round-name">{finished ? "Final jump" : ROUND_NAMES[round]}</span>
      </div>
      <div>
        {/* While a round is on, the seconds spent on it so far. In between, the score. */}
        <span className="label">{playing ? "This round" : "Score"}</span>
        <span className="clock">{playing ? formatTime(roundSeconds(game, now)) : pointsSoFar(game)}</span>
      </div>
      <div className="progress">
        <ol className="stops" aria-hidden="true">
          {ROUND_NAMES.map((name, i) => (
            <li key={name} className={i < round ? "past" : i === round ? "now" : ""} />
          ))}
        </ol>
        {game.jetpack > 0 && game.phase !== "upgrade" && (
          <span className="pack" style={{ "--c": stageColor(game.jetpack) }}>
            Jetpack {game.jetpack}
          </span>
        )}
      </div>
    </div>
  );
}
