import Logo from "./Logo.jsx";
import NextPuzzle from "./NextPuzzle.jsx";
import StartButtons from "./StartButtons.jsx";
import RoundIcon from "./RoundIcon.jsx";
import { dayNumber, longDate } from "../lib/daily.js";
import { loadBest, loadSpeedRun } from "../lib/bestScore.js";
import { MAX_RARITY, MAX_TIME, MAX_TOTAL, formatTime } from "../lib/scoring.js";

const PREVIEW = ["Groups", "Question", "Dots", "Question", "Crossword", "Question"];

export default function Intro({ today, onStart }) {
  const best = loadBest(today);
  const fastest = loadSpeedRun(today);

  return (
    <main className="intro">
      <header data-horizon>
        <Logo />
        <p className="tagline">The daily race around the world</p>
        <p className="premise">Six rounds on one clock. A perfect score is one full spin.</p>
        <p className="date">
          #{dayNumber(today)}, {longDate(today)}
        </p>
      </header>

      <div className="launch">
        <StartButtons label="Start the race" onStart={onStart} />
        <div className="panel plan">
          <ol className="preview" aria-label="Today’s rounds">
            {PREVIEW.map((name, i) => (
              <li key={i}>
                <RoundIcon round={i} />
                {name}
              </li>
            ))}
          </ol>
          <details>
            <summary>How to play</summary>
            <ol>
              <li>Sort 12 words into four groups of three. Wrong guesses are free.</li>
              <li>Answer a question. Rarer answers score more and add more stages to your jetpack.</li>
              <li>Dots flash for 2 seconds. Guess how many. Each dot you’re off by adds a second.</li>
              <li>Answer one more question.</li>
              <li>Solve a galaxy crossword, with diagonals. A revealed letter adds 15 seconds.</li>
              <li>Answer the last question, then make your final rocket jump.</li>
            </ol>
            <p>
              The better you do in a round, the further you travel after it. The score is out of {MAX_TOTAL}: up
              to {MAX_TIME} for time and {MAX_RARITY} for rarity. A perfect score is one full spin.
            </p>
            <p>
              Every second counts: a round’s time points drain from the moment it starts. Before each round a
              page explains it, and the clock waits until you’re ready. Skipping a round earns nothing.
            </p>
            <p>
              A speed run has the same rounds and scoring, but no pages or pauses. The clock runs from the first
              round to the last answer.
            </p>
          </details>
          <div className="today">
            {best > 0 && (
              <p>
                Best today <b>{best}</b> of {MAX_TOTAL}
              </p>
            )}
            {fastest > 0 && (
              <p>
                Best speed run <b>{formatTime(fastest)}</b>
              </p>
            )}
            <NextPuzzle />
          </div>
        </div>
      </div>
    </main>
  );
}
