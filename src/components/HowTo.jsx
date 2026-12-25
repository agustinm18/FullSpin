import RoundIcon from "./RoundIcon.jsx";
import Worth from "./Worth.jsx";
import Arrow from "../rounds/crossword/Arrow.jsx";
import { ROUND_COUNT } from "../lib/game.js";
import { HINT_PENALTY, TIER_STAGES, TIME_ROUNDS } from "../lib/scoring.js";

const touch = matchMedia("(pointer: coarse)").matches;

const GROUPS = {
  title: "Sort the words",
  goal: "Sort 12 words into four groups of three.",
  picture: (
    <div className="how-trio">
      <span>Circle</span>
      <span>Square</span>
      <span>Triangle</span>
      <b>Shapes</b>
    </div>
  ),
  steps: [
    "Pick three words that belong together. The third one checks your group.",
    "Some words seem to fit two groups, but only one way sorts all 12.",
    "A wrong group costs nothing but time.",
  ],
};

const question = (goal, last) => ({
  title: "Name something rare",
  goal,
  picture: <Worth />,
  steps: [
    "Type one answer that fits. The rarer it is, the more it scores.",
    `Your answer also adds ${TIER_STAGES.slice(0, -1).join(", ")} or ${TIER_STAGES.at(-1)} stages to your jetpack.`,
    last ?? "If an answer isn’t on the list, try another. It costs nothing but time.",
  ],
});

const DOTS = {
  title: "Count the dots",
  goal: "Dots flash up for 2 seconds. Guess how many there were.",
  steps: [
    "They appear as soon as you press the button, so be ready to look.",
    "Then type your best guess. You only get one.",
    "Each dot you’re off by adds a second to your time.",
  ],
};

const CROSSWORD = {
  title: "Solve the crossword",
  goal: "Fill the grid. Words can run diagonally too.",
  picture: (
    <ul className="how-ways">
      {[["across", "Across"], ["down", "Down"], ["diagonal", "Diagonal"], ["rising", "Rising"]].map(([dir, name]) => (
        <li key={dir}>
          <Arrow dir={dir} />
          {name}
        </li>
      ))}
    </ul>
  ),
  steps: [
    touch
      ? "Tap a square and type. Tap it again to switch direction."
      : "Click a square and type. Space switches direction, and Tab goes to the next word.",
    "The arrow beside each clue shows which way its word runs.",
    `Stuck? “Reveal letter” fills one in, but adds ${HINT_PENALTY} seconds.`,
  ],
};

// In round order, to match ROUND_NAMES in lib/game.js
const PAGES = [
  GROUPS,
  question("Give one answer to a question. Common answers score low, rare ones score high."),
  DOTS,
  question("A new question, with the same rules as the last one."),
  CROSSWORD,
  question(
    "One more question, with the same rules.",
    "Then comes the final rocket jump. A better jetpack flies higher."
  ),
];

// Shown before each round. The clock is paused until the button is pressed.
export default function HowTo({ round, onReady }) {
  const { title, goal, picture, steps } = PAGES[round];

  return (
    <section className="panel how" aria-labelledby="how-title">
      <p className="eyebrow">
        <RoundIcon round={round} />
        How to play round {round + 1} of {ROUND_COUNT}
      </p>
      <h2 id="how-title">{title}</h2>
      <p className="goal">{goal}</p>
      {picture}
      <ul className="steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <button
        className="start"
        autoFocus
        onClick={onReady}
        // Holding Enter from the last round must not skip this page.
        onKeyDown={(e) => e.repeat && e.preventDefault()}
      >
        I’m ready
      </button>
      <p className="waiting">
        The clock is paused. Up to {TIME_ROUNDS[round].max} time points, and every second counts.
      </p>
    </section>
  );
}
