import {
  HINT_PENALTY,
  TIER_NAMES,
  TIER_POINTS,
  TIER_STAGES,
  dotsPenalty,
  timePoints,
  toDegrees,
} from "./scoring.js";

export const ROUND_NAMES = ["Groups", "Question 1", "Dots", "Question 2", "Crossword", "Last question"];
export const ROUND_COUNT = ROUND_NAMES.length;

// A skipped round earns nothing, but the runner still takes a few steps to the next one.
const MIN_LEG = 2; // degrees

// intro   -> drop     the runner falls to the planet
// drop    -> play     a round is on and the clock is running
// play    -> upgrade  after an answer: the jetpack powers up, clock paused
// upgrade -> travel   the planet turns to the next round, clock paused
// play    -> travel   after every other round
// ...     -> launch   after the last round: the final rocket jump
// launch  -> done     results
export const initialGame = {
  phase: "intro",
  puzzle: null, // the day being played, from lib/daily.js
  run: 0, // goes up on every restart, so rounds always remount fresh
  round: 0,
  clock: 0, // seconds banked so far, penalties included
  roundStart: 0, // what the clock said when this round began
  resumedAt: 0, // performance.now() when the clock last started running
  travelled: 0, // degrees turned so far, for the scene only
  leg: { points: 0, degrees: 0 }, // what the latest round earned, and how far that goes
  earned: [], // one { time, rarity } per finished round, in points
  jetpack: 0, // stage, from 0 (none) to MAX_JETPACK. Every answer adds to it.
  upgrade: { from: 0, to: 0, tier: 0 }, // jetpack stages for the latest answer
  answers: [], // answers[questionIndex] = { value, tier }
  log: [], // one line per finished round
  message: "",
};

export const elapsed = (game, now) =>
  game.clock + (game.phase === "play" ? Math.max(0, now - game.resumedAt) / 1000 : 0);

const afterRound = (round) => (round < ROUND_COUNT ? "travel" : "launch");

// Points earned so far
export const pointsSoFar = (game) => game.earned.reduce((sum, e) => sum + e.time + e.rarity, 0);

// Seconds spent on the round being played, penalties included
export const roundSeconds = (game, now) => elapsed(game, now) - game.roundStart;

// Banks the time and points, then heads for the next round or the finish. The planet turns
// by exactly what the round earned.
function advance(game, now, message, line, { penalty = 0, rarity = 0, skipped = false, phase } = {}) {
  const clock = elapsed(game, now) + penalty;
  const time = skipped ? 0 : timePoints(game.round, clock - game.roundStart);
  const points = time + rarity;
  const degrees = toDegrees(points);
  const round = game.round + 1;

  return {
    ...game,
    phase: phase ?? afterRound(round),
    round,
    clock,
    roundStart: clock,
    message,
    log: [...game.log, line],
    earned: [...game.earned, { time, rarity }],
    leg: { points, degrees },
    travelled: game.travelled + Math.max(MIN_LEG, degrees),
  };
}

export function gameReducer(game, action) {
  if (action.type === "start") return { ...initialGame, phase: "drop", run: game.run + 1, puzzle: action.puzzle };

  // The animation for `action.from` has finished: move on.
  if (action.type === "settled") {
    if (game.phase !== action.from) return game;
    if (game.phase === "upgrade") return { ...game, phase: afterRound(game.round) };
    if (game.phase === "launch") return { ...game, phase: "done" };
    return { ...game, phase: "play", resumedAt: action.now, message: "" };
  }

  // Ignore anything sent by a round that is already over.
  if (game.phase !== "play" || action.round !== game.round) return game;

  switch (action.type) {
    case "say":
      return { ...game, message: action.message };

    // close: two of the three words belonged together
    case "wrongGroup":
      return { ...game, message: action.close ? "So close, one word is off." : "Not a group." };

    case "groupsSolved":
      return advance(game, action.now, "All four groups found.", "Groups: solved");

    // One crossword letter filled in for the player
    case "hint":
      return {
        ...game,
        clock: game.clock + HINT_PENALTY,
        message: `Letter revealed. +${HINT_PENALTY} seconds`,
      };

    case "answered": {
      const { question, value, tier } = action;
      const answers = [...game.answers];
      answers[question] = { value, tier };
      const upgrade = { from: game.jetpack, to: game.jetpack + TIER_STAGES[tier], tier };
      return advance(
        {
          ...game,
          answers,
          upgrade,
          jetpack: upgrade.to,
        },
        action.now,
        "",
        `Question ${question + 1}: ${TIER_NAMES[tier]}`,
        { rarity: TIER_POINTS[tier], phase: "upgrade" }
      );
    }

    case "dotsGuessed": {
      const { guess, actual } = action;
      const off = Math.abs(guess - actual);
      const penalty = dotsPenalty(guess, actual);
      return advance(
        game,
        action.now,
        off ? `There were ${actual} dots. +${penalty} second${penalty === 1 ? "" : "s"}` : `Exactly ${actual} dots!`,
        `Dots: ${guess}, actual ${actual}`,
        { penalty }
      );
    }

    // hints: how many letters were revealed
    case "crosswordSolved": {
      const { hints = 0 } = action;
      const note = hints ? `solved with ${hints} hint${hints === 1 ? "" : "s"}` : "solved, no hints";
      return advance(game, action.now, "Crossword complete.", `Crossword: ${note}`);
    }

    case "skip":
      return advance(
        game,
        action.now,
        "Skipped.",
        `Round ${game.round + 1}: skipped`,
        { skipped: true }
      );

    default:
      return game;
  }
}

export function finalScores(game) {
  const time = game.earned.reduce((sum, e) => sum + e.time, 0);
  const rarity = game.earned.reduce((sum, e) => sum + e.rarity, 0);
  return { time, rarity, total: time + rarity };
}
