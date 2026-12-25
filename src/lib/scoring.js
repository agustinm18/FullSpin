export const QUESTIONS_PER_DAY = 3;

// The score is out of 1000: 550 for time and 450 for rarity. To rebalance it, change
// TIME_ROUNDS and TIER_POINTS, and keep the total at 1000.

// Time points, one entry per round, in round order.
// max: points at zero seconds. They drain from the moment the round starts.
// half: every time this many seconds pass, half of the points left are lost.
export const TIME_ROUNDS = [
  { max: 150, half: 75 }, // Groups
  { max: 40, half: 30 }, // Question 1
  { max: 60, half: 40 }, // Dots
  { max: 40, half: 30 }, // Question 2
  { max: 220, half: 125 }, // Crossword
  { max: 40, half: 30 }, // Last question
];

// Rarity points, one per tier
export const TIER_POINTS = [30, 65, 100, 150];
export const TIER_NAMES = ["common", "rare", "very rare", "universal"];
// Jetpack stages added by one answer of each tier. If the maximum goes above 18,
// add more stages to STAGES in scene/astronaut.js.
export const TIER_STAGES = [1, 2, 3, 6];
export const MAX_JETPACK = TIER_STAGES[TIER_STAGES.length - 1] * QUESTIONS_PER_DAY;

export const TOP_TIER = TIER_POINTS.length - 1;
export const MAX_RARITY = TIER_POINTS[TOP_TIER] * QUESTIONS_PER_DAY;
export const MAX_TIME = TIME_ROUNDS.reduce((sum, round) => sum + round.max, 0);
export const MAX_TOTAL = MAX_TIME + MAX_RARITY;

export const HINT_PENALTY = 15; // seconds, for one revealed crossword letter

// Every dot you are off by costs a second.
const MOST_DOT_SECONDS = 60;
export const dotsPenalty = (guess, actual) => Math.min(MOST_DOT_SECONDS, Math.abs(guess - actual));

// Points for taking this many seconds over a round, penalties included
export function timePoints(round, seconds) {
  const { max, half } = TIME_ROUNDS[round];
  return Math.round(max * 0.5 ** (seconds / half));
}

// 83.46 -> "1:23.4"
export function formatTime(seconds) {
  const tenths = Math.floor(seconds * 10);
  const mins = Math.floor(tenths / 600);
  const secs = String(Math.floor(tenths / 10) % 60).padStart(2, "0");
  return `${mins}:${secs}.${tenths % 10}`;
}

// The maximum score is exactly one full spin of the planet.
export const FULL_SPIN = 360;
export const toDegrees = (points) => (points / MAX_TOTAL) * FULL_SPIN;
