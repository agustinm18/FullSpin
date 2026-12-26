import {
  HINT_PENALTY,
  TIER_NAMES,
  TIER_POINTS,
  TIER_STAGES,
  dotsPenalty,
  timePoints,
  toDegrees,
} from "./scoring.js";
import titleCase from "../components/titleCase.js";

export const ROUND_NAMES = ["Groups", "Question 1", "Dots", "Question 2", "Crossword", "Last question"];
export const ROUND_COUNT = ROUND_NAMES.length;

// A skipped round earns nothing, but the runner still takes a few steps to the next one.
const MIN_LEG = 2; // degrees

// intro   -> drop     the runner falls to the planet
// drop    -> ready    the how-to-play page for the next round, clock paused
// ready   -> play     the player pressed the button: a round is on and the clock is running
// play    -> upgrade  after an answer: the jetpack powers up, clock paused
// upgrade -> travel   the planet turns to the next round, clock paused
// play    -> travel   after every other round
// ...     -> launch   after the last round: the final rocket jump
// launch  -> done     results
//
// A speed run has no pages and no pauses between rounds. It goes drop -> play, then straight
// from each round to the next, and the clock runs until the last answer.
export const initialGame = {
  phase: "intro",
  speedRun: false,
  puzzle: null, // the day being played, from lib/daily.js
  run: 0, // goes up on every restart, so rounds always remount fresh
  round: 0,
  clock: 0, // seconds banked so far, penalties included
  roundStart: 0, // what the clock said when this round began
  resumedAt: 0, // performance.now() when the clock last started running
  stoppedAt: null, // performance.now() when a finished round stopped the clock, waiting for Continue
  travelled: 0, // degrees turned so far, for the scene only
  leg: { points: 0, degrees: 0 }, // what the latest round earned, and how far that goes
  earned: [], // one { time, rarity } per finished round, in points
  times: [], // seconds each finished round took, penalties included
  skips: 0,
  jetpack: 0, // stage, from 0 (none) to MAX_JETPACK. Every answer adds to it.
  upgrade: { from: 0, to: 0, tier: 0 }, // jetpack stages for the latest answer
  answers: [], // answers[questionIndex] = { value, tier }
  log: [], // one line per finished round
  message: "",
};

export const elapsed = (game, now) =>
  game.clock + (game.phase === "play" ? Math.max(0, (game.stoppedAt ?? now) - game.resumedAt) / 1000 : 0);

// Two quick taps on Skip must not skip the next round of a speed run as well.
const SKIP_GUARD_MS = 700;

const afterRound = (round) => (round < ROUND_COUNT ? "travel" : "launch");

// Points earned so far
export const pointsSoFar = (game) => game.earned.reduce((sum, e) => sum + e.time + e.rarity, 0);

// Seconds spent on the round being played, penalties included
export const roundSeconds = (game, now) => elapsed(game, now) - game.roundStart;

// Banks the time and points, then heads for the next round or the finish. The planet turns
// by exactly what the round earned.
// action.now is when the round ended. action.at is when it was reported, which can be a
// moment later if the round showed its finished board first.
function advance(game, { now, at }, message, line, { penalty = 0, rarity = 0, skipped = false, phase } = {}) {
  const clock = elapsed(game, now) + penalty;
  const seconds = clock - game.roundStart;
  const time = skipped ? 0 : timePoints(game.round, seconds);
  const points = time + rarity;
  const degrees = toDegrees(points);
  const round = game.round + 1;

  const nonstop = game.speedRun && round < ROUND_COUNT;

  return {
    ...game,
    phase: nonstop ? "play" : game.speedRun ? "launch" : (phase ?? afterRound(round)),
    resumedAt: at,
    stoppedAt: null,
    round,
    clock,
    roundStart: clock,
    message,
    log: [...game.log, line],
    earned: [...game.earned, { time, rarity }],
    times: [...game.times, seconds],
    skips: game.skips + (skipped ? 1 : 0),
    leg: { points, degrees },
    travelled: game.travelled + Math.max(MIN_LEG, degrees),
  };
}

export function gameReducer(game, action) {
  if (action.type === "start") {
    const { puzzle, speedRun = false } = action;
    return { ...initialGame, phase: "drop", run: game.run + 1, puzzle, speedRun };
  }

  // The animation for `action.from` has finished: move on.
  if (action.type === "settled") {
    if (game.phase !== action.from) return game;
    if (game.phase === "upgrade") return { ...game, phase: afterRound(game.round) };
    if (game.phase === "launch") return { ...game, phase: "done" };
    if (game.speedRun) return { ...game, phase: "play", resumedAt: action.now, message: "" };
    return { ...game, phase: "ready", message: "" };
  }

  // The player has read the how-to-play page.
  if (action.type === "ready") {
    return game.phase === "ready" ? { ...game, phase: "play", resumedAt: action.now } : game;
  }

  // Ignore anything sent by a round that is already over.
  if (game.phase !== "play" || action.round !== game.round) return game;

  switch (action.type) {
    case "say":
      return { ...game, message: action.message };

    // close: two of the three words belonged together
    case "wrongGroup":
      return { ...game, message: action.close ? "So close, one word is off." : "Not a group." };

    // The board is finished, but the player is still reading it.
    case "stopClock":
      return { ...game, stoppedAt: action.now, message: action.message };

    case "groupsSolved":
      return advance(game, action, "All four groups found.", "Groups: solved");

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
        action,
        // Only a speed run shows this. Otherwise the jetpack upgrade says it.
        game.speedRun
          ? `“${titleCase(value)}” is ${TIER_NAMES[tier]}. +${TIER_POINTS[tier]} points`
          : "",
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
        action,
        off ? `There were ${actual} dots. +${penalty} second${penalty === 1 ? "" : "s"}` : `Exactly ${actual} dots!`,
        `Dots: ${guess}, actual ${actual}`,
        { penalty }
      );
    }

    // hints: how many letters were revealed
    case "crosswordSolved": {
      const { hints = 0 } = action;
      const note = hints ? `solved with ${hints} hint${hints === 1 ? "" : "s"}` : "solved, no hints";
      return advance(game, action, "Crossword complete.", `Crossword: ${note}`);
    }

    case "skip":
      if (action.now - game.resumedAt < SKIP_GUARD_MS) return game;
      return advance(
        game,
        action,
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
