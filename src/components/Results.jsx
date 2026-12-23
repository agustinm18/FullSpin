import { useCallback, useEffect, useState } from "react";
import LapCount from "./LapCount.jsx";
import ScoreCard from "./ScoreCard.jsx";
import NextPuzzle from "./NextPuzzle.jsx";
import Review from "./Review.jsx";
import RoundIcon from "./RoundIcon.jsx";
import { SCORE_COLORS, TIER_COLORS } from "../data/colors.js";
import { ROUND_NAMES, finalScores } from "../lib/game.js";
import { loadBest, saveBest } from "../lib/bestScore.js";
import {
  FULL_SPIN,
  TIER_NAMES,
  TIER_POINTS,
  TOP_TIER,
  MAX_DOTS,
  MAX_RARITY,
  MAX_SPEED,
  POINTS_PER_SECOND,
  MAX_TOTAL,
  formatTime,
  toDegrees,
} from "../lib/scoring.js";

// "Dots: guessed 50, actual 55" is shown as a name and an outcome.
function RoundLine({ round, line }) {
  const outcome = line.slice(line.indexOf(": ") + 2);
  const tier = TIER_NAMES.indexOf(outcome);
  return (
    <li>
      <RoundIcon round={round} />
      <span>{ROUND_NAMES[round]}</span>
      <span className="outcome" style={tier < 0 ? undefined : { color: TIER_COLORS[tier] }}>
        {outcome.charAt(0).toUpperCase() + outcome.slice(1)}
      </span>
    </li>
  );
}

export default function Results({ game, today, onAgain }) {
  const { puzzle } = game;
  const { speed, rarity, dots, total } = finalScores(game);
  const time = formatTime(game.clock);
  const seconds = (Math.floor(game.clock * 10) / 10).toFixed(1); // rounds down, like the clock
  const degrees = Math.floor(toDegrees(total));
  // Whole degrees for each card, rounded so the three add up to the total
  const speedTo = Math.floor(toDegrees(speed));
  const rarityTo = Math.floor(toDegrees(speed + rarity));
  const ride = game.jetpack
    ? `around the world with a stage ${game.jetpack} jetpack`
    : "around the world on foot";
  const percent = Math.floor((total / MAX_TOTAL) * 100);

  const [best] = useState(() => Math.max(total, loadBest(puzzle.key)));
  useEffect(() => saveBest(puzzle.key, best), [puzzle, best]);

  // The flight plays first, then the final distance lands.
  const [landed, setLanded] = useState(false);
  const land = useCallback(() => setLanded(true), []);

  const [copyNote, setCopyNote] = useState("");
  const copy = async () => {
    const summary =
      `Fullspin #${puzzle.number}: ${total} / ${MAX_TOTAL} in ${time}\n` +
      `${degrees}° ${ride} (${percent}% of a full spin)\n` +
      `Speed ${speed}, rarity ${rarity}, dots ${dots}`;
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
          Finish line <span>Fullspin #{puzzle.number}</span>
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
            <div>
              <dt>Your best today</dt>
              <dd>{best}</dd>
            </div>
          </dl>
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
          <ScoreCard name="Speed" value={speed} max={MAX_SPEED} degrees={speedTo} color={SCORE_COLORS.speed}>
            Starts at {MAX_SPEED} and loses {POINTS_PER_SECOND} a second. Your time was {seconds} s,
            penalties included.
          </ScoreCard>
          <ScoreCard name="Rarity" value={rarity} max={MAX_RARITY} degrees={rarityTo - speedTo} color={SCORE_COLORS.rarity}>
            Up to {TIER_POINTS[TOP_TIER]} for each question.
          </ScoreCard>
          <ScoreCard name="Dots" value={dots} max={MAX_DOTS} degrees={degrees - rarityTo} color={SCORE_COLORS.dots}>
            Closer guesses score more.
          </ScoreCard>
        </section>

        <section className="panel">
          <h3>Your rounds</h3>
          <ol className="log">
            {game.log.map((line, i) => (
              <RoundLine key={i} round={i} line={line} />
            ))}
          </ol>
        </section>

        <section className="panel">
          <h3>Could you have done better?</h3>
          <Review questions={puzzle.questions} answers={game.answers} />
        </section>

        <button className="start" onClick={onAgain}>
          {today === puzzle.key ? "Race again" : "Race the new puzzles"}
        </button>
        <NextPuzzle />
      </div>
    </main>
  );
}
