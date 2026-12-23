export const QUESTIONS_PER_DAY = 3;
export const MAX_SPEED = 2000;
export const MAX_DOTS = 200;

// One per rarity tier
export const TIER_POINTS = [60, 130, 200, 300];
export const TIER_NAMES = ["common", "rare", "very rare", "universal"];
// Jetpack stages added by one answer of each tier. If the maximum goes above 18,
// add more stages to STAGES in scene/astronaut.js.
export const TIER_STAGES = [1, 2, 3, 6];
export const MAX_JETPACK = TIER_STAGES[TIER_STAGES.length - 1] * QUESTIONS_PER_DAY;

export const TOP_TIER = TIER_POINTS.length - 1;
export const MAX_RARITY = TIER_POINTS[TOP_TIER] * QUESTIONS_PER_DAY;

export const MAX_TOTAL = MAX_SPEED + MAX_RARITY + MAX_DOTS;

export const POINTS_PER_SECOND = 5; // how fast the speed score drops
export const HINT_PENALTY = 15; // seconds, for one revealed crossword letter
// Seconds added for skipping each round, in round order. The long rounds cost more to
// skip, or skipping would beat solving them.
export const SKIP_PENALTIES = [90, 30, 30, 30, 180, 30];

export const speedScore = (seconds) =>
  Math.max(0, Math.round(MAX_SPEED - seconds * POINTS_PER_SECOND));

export const dotsScore = (guess, actual) =>
  Math.round(MAX_DOTS * Math.max(0, 1 - (2 * Math.abs(guess - actual)) / actual));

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
