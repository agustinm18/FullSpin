export const QUESTIONS_PER_DAY = 3;

// The score is out of 1000: 550 for time and 450 for rarity. To rebalance it, change
// TIME_ROUNDS and TIER_POINTS, and keep the total at 1000.

// Time points, one entry per round, in round order.
// max: points for finishing with no time wasted.
// target: seconds you can take before any time counts as wasted.
// half: every time this many seconds are wasted, half of the points are lost.
export const TIME_ROUNDS = [
  { max: 150, target: 15, half: 60 }, // Groups
  { max: 40, target: 5, half: 20 }, // Question 1
  { max: 60, target: 6, half: 20 }, // Dots
  { max: 40, target: 5, half: 20 }, // Question 2
  { max: 220, target: 40, half: 100 }, // Crossword
  { max: 40, target: 5, half: 20 }, // Last question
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
  const { max, target, half } = TIME_ROUNDS[round];
  const wasted = Math.max(0, seconds - target);
  return Math.round(max * 0.5 ** (wasted / half));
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
