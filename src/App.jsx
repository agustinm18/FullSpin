import { useEffect, useReducer } from "react";
import { Analytics } from "@vercel/analytics/react";
import useToday from "./lib/useToday.js";
import { puzzleFor, todayKey } from "./lib/daily.js";
import Scene from "./components/Scene.jsx";
import Intro from "./components/Intro.jsx";
import Upgrade from "./components/Upgrade.jsx";
import Distance from "./components/Distance.jsx";
import Countdown from "./components/Countdown.jsx";
import Hud from "./components/Hud.jsx";
import Results from "./components/Results.jsx";
import Groups from "./rounds/Groups.jsx";
import Question from "./rounds/Question.jsx";
import Dots from "./rounds/Dots.jsx";
import Crossword from "./rounds/Crossword.jsx";
import { ROUND_NAMES, gameReducer, initialGame } from "./lib/game.js";
import { phaseMs } from "./scene/timing.js";

// The six rounds, in order. Each one calls send({ type, ... }) to report back.
const ROUNDS = [
  (send, day) => <Groups groups={day.groups} words={day.words} send={send} />,
  (send, day) => <Question index={0} question={day.questions[0]} send={send} />,
  (send, day) => <Dots dots={day.dots} send={send} />,
  (send, day) => <Question index={1} question={day.questions[1]} send={send} />,
  (send, day) => <Crossword puzzle={day.crossword} send={send} />,
  (send, day) => <Question index={2} question={day.questions[2]} send={send} />,
];

export default function App() {
  const [game, dispatch] = useReducer(gameReducer, initialGame);
  const today = useToday();
  const { phase, round, run, message, upgrade, leg } = game;

  const send = (action) => dispatch({ round, now: performance.now(), ...action });
  const start = () => {
    scrollTo(0, 0);
    // A race keeps the puzzles it started with, even if it runs past midnight.
    dispatch({ type: "start", puzzle: puzzleFor(todayKey()) });
  };

  // The clock waits while any of these animations plays.
  useEffect(() => {
    if (!["drop", "upgrade", "travel", "launch"].includes(phase)) return;
    const settle = () => dispatch({ type: "settled", from: phase, now: performance.now() });
    const id = setTimeout(settle, phaseMs(phase, game));
    return () => clearTimeout(id);
  }, [phase, round, run, upgrade, leg]);

  useEffect(() => {
    if (phase === "done") scrollTo(0, 0);
  }, [phase]);

  const racing = phase !== "intro" && phase !== "done";

  return (
    <>
      <Scene game={game} />

      {phase === "intro" && <Intro today={today} onStart={start} />}

      {racing && (
        <main className={`race round-${round}`}>
          <Hud game={game} />
          <div className="ground" data-horizon />

          {phase === "upgrade" && <Upgrade key={round} game={game} />}
          {phase === "launch" && <Countdown jetpack={game.jetpack} />}

          {phase === "play" && (
            <section className="panel" key={`${run}-${round}`}>
              {ROUNDS[round](send, game.puzzle)}
              <footer>
                <p className="msg" role="status">
                  {message}
                </p>
                <button
                  className="quiet"
                  onClick={() => send({ type: "skip" })}
                  onKeyDown={(e) => e.repeat && e.preventDefault()}
                >
                  Skip (0 points)
                </button>
              </footer>
            </section>
          )}

          {(phase === "drop" || phase === "travel") && (
            <div className={phase === "drop" ? "between landing" : "between"} role="status">
              {message && <p>{message}</p>}
              {phase === "travel" && <Distance leg={leg} />}
              <p className="next">
                {phase === "drop" ? "First" : "Next"}: {ROUND_NAMES[round]}
              </p>
            </div>
          )}
        </main>
      )}

      {phase === "done" && <Results key={run} game={game} today={today} onAgain={start} />}
      
      <Analytics />
    </>
  );
}
