import { useCallback, useEffect, useState } from "react";
import LapCount from "./LapCount.jsx";
import ScoreCard from "./ScoreCard.jsx";
import NextPuzzle from "./NextPuzzle.jsx";
import Review from "./Review.jsx";
import StartButtons from "./StartButtons.jsx";
import RoundIcon from "./RoundIcon.jsx";
import { SCORE_COLORS, TIER_COLORS } from "../data/colors.js";
import { ROUND_NAMES, finalScores } from "../lib/game.js";
import { loadBest, loadSpeedRun, saveBest, saveSpeedRun } from "../lib/bestScore.js";
import {
  FULL_SPIN,
  TIER_NAMES,
  TIER_POINTS,
  TOP_TIER,
  MAX_RARITY,
  MAX_TIME,
  MAX_TOTAL,
  formatTime,
  toDegrees,
} from "../lib/scoring.js";

// "Dots: 50, actual 55" is shown as a name and an outcome.
function RoundLine({ round, line, earned, seconds }) {
  const outcome = line.slice(line.indexOf(": ") + 2);
  const tier = TIER_NAMES.indexOf(outcome);
  return (
    <li>
      <RoundIcon round={round} />
      <span>
        {ROUND_NAMES[round]}
        <span className="took">{formatTime(seconds)}</span>
      </span>
      <span className="outcome" style={tier < 0 ? undefined : { color: TIER_COLORS[tier] }}>
        {outcome.charAt(0).toUpperCase() + outcome.slice(1)}
      </span>
      <b>+{earned.time + earned.rarity}</b>
    </li>
  );
}

export default function Results({ game, today, onAgain }) {
  const { puzzle } = game;
  const { time: timeScore, rarity, total } = finalScores(game);
  const time = formatTime(game.clock);
  const degrees = Math.floor(toDegrees(total));
  // Whole degrees for each card, rounded so the two add up to the total
  const timeTo = Math.floor(toDegrees(timeScore));
  const ride = game.jetpack
    ? `around the world with a stage ${game.jetpack} jetpack`
    : "around the world on foot";
  const percent = Math.floor((total / MAX_TOTAL) * 100);

  const [best] = useState(() => Math.max(total, loadBest(puzzle.key)));
  useEffect(() => saveBest(puzzle.key, best), [puzzle, best]);

  // Only a speed run with every round finished sets a time.
  const [fastest] = useState(() => {
    const before = loadSpeedRun(puzzle.key);
    if (!game.speedRun || game.skips) return before;
    return before ? Math.min(before, game.clock) : game.clock;
  });
  useEffect(() => {
    if (fastest) saveSpeedRun(puzzle.key, fastest);
  }, [puzzle, fastest]);

  // The flight plays first, then the final distance lands.
  const [landed, setLanded] = useState(false);
  const land = useCallback(() => setLanded(true), []);

  const [copyNote, setCopyNote] = useState("");
  const copy = async () => {
    const summary =
      `Fullspin #${puzzle.number}${game.speedRun ? " speed run" : ""}: ${total} / ${MAX_TOTAL} in ${time}\n` +
      `${degrees}° ${ride} (${percent}% of a full spin)\n` +
      `Time ${timeScore}, rarity ${rarity}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyNote("Copied.");
    } catch {
      setCopyNote("Couldn’t copy. Select your score instead.");
    }
  };

  return (
    <main className="results">
      <section className="lap">
        <h2>
          {game.speedRun ? "Speed run" : "Finish line"} <span>Fullspin #{puzzle.number}</span>
        </h2>
        <p className={landed ? "degrees landed" : "degrees"}>
          <LapCount degrees={degrees} jetpack={game.jetpack} onLanded={land} />
        </p>
        <p className="tagline">{ride}</p>
        <p className={landed ? "verdict" : "verdict waiting"}>
          {total === MAX_TOTAL
            ? "One full spin. A perfect run."
            : `${percent}% of a full spin, ${FULL_SPIN - degrees}° short.`}
        </p>
        <div className="globe" data-globe />
      </section>

      <div className="details">
        <section className="panel total">
          <dl>
            <div>
              <dt>Score</dt>
              <dd>
                <b>{total}</b> of {MAX_TOTAL}
              </dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{time}</dd>
            </div>
            {game.speedRun ? (
              <div>
                <dt>Best speed run today</dt>
                <dd>{fastest ? formatTime(fastest) : "None yet"}</dd>
              </div>
            ) : (
              <div>
                <dt>Your best today</dt>
                <dd>{best}</dd>
              </div>
            )}
          </dl>
          {game.speedRun && game.skips > 0 && (
            <p className="skipped">Finish every round without skipping to set a speed run time.</p>
          )}
          <div className="actions">
            <button className="quiet" onClick={copy}>
              Copy result
            </button>
            <span className="msg" role="status">
              {copyNote}
            </span>
          </div>
        </section>

        <section>
          <h3>Where the distance came from</h3>
          <ScoreCard name="Time" value={timeScore} max={MAX_TIME} degrees={timeTo} color={SCORE_COLORS.time}>
            Points drain with every second on the clock.
          </ScoreCard>
          <ScoreCard name="Rarity" value={rarity} max={MAX_RARITY} degrees={degrees - timeTo} color={SCORE_COLORS.rarity}>
            Up to {TIER_POINTS[TOP_TIER]} for each question.
          </ScoreCard>
        </section>

        <section className="panel">
          <h3>Your rounds</h3>
          <ol className="log">
            {game.log.map((line, i) => (
              <RoundLine key={i} round={i} line={line} earned={game.earned[i]} seconds={game.times[i]} />
            ))}
          </ol>
        </section>

        <section className="panel">
          <h3>Could you have done better?</h3>
          <Review questions={puzzle.questions} answers={game.answers} />
        </section>

        <StartButtons label={today === puzzle.key ? "Race again" : "Race the new puzzles"} onStart={onAgain} />
        <NextPuzzle />
      </div>
    </main>
  );
}
