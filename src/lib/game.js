import {
  MAX_SPEED,
  HINT_PENALTY,
  POINTS_PER_SECOND,
  SKIP_PENALTIES,
  TIER_NAMES,
  TIER_POINTS,
  TIER_STAGES,
  dotsScore,
  speedScore,
  toDegrees,
} from "./scoring.js";

export const ROUND_NAMES = ["Groups", "Question 1", "Dots", "Question 2", "Crossword", "Last question"];
export const ROUND_COUNT = ROUND_NAMES.length;

// Even a slow round moves the runner on a little, so the planet always turns.
const MIN_LEG = 16; // degrees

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
  resumedAt: 0, // performance.now() when the clock last started running
  travelled: 0, // degrees turned so far, for the scene only
  rarity: 0,
  jetpack: 0, // stage, from 0 (none) to MAX_JETPACK. Every answer adds to it.
  upgrade: { from: 0, to: 0, tier: 0 }, // jetpack stages for the latest answer
  dots: 0,
  answers: [], // answers[questionIndex] = { value, tier }
  log: [], // one line per finished round
  message: "",
};

export const elapsed = (game, now) =>
  game.clock + (game.phase === "play" ? Math.max(0, now - game.resumedAt) / 1000 : 0);

const afterRound = (round) => (round < ROUND_COUNT ? "travel" : "launch");

// Banks the time, then heads for the next round or the finish.
function advance(game, now, message, line, { penalty = 0, phase } = {}) {
  const round = game.round + 1;
  const clock = elapsed(game, now) + penalty;

  // A round's share of the speed score, less the time used, plus points earned.
  const speedSoFar = Math.max(0, (MAX_SPEED * round) / ROUND_COUNT - clock * POINTS_PER_SECOND);
  const reached = toDegrees(speedSoFar + game.rarity + game.dots);

  return {
    ...game,
    phase: phase ?? afterRound(round),
    round,
    clock,
    message,
    log: [...game.log, line],
    travelled: Math.max(game.travelled + MIN_LEG, reached),
  };
}

export function gameReducer(game, action) {
  if (action.type === "start") return { ...initialGame, phase: "drop", run: game.run + 1, puzzle: action.puzzle };

  // The animation for `action.from` has finished: move on.
  if (action.type === "settled") {
    if (game.phase !== action.from) return game;
    if (game.phase === "upgrade") return { ...game, phase: afterRound(game.round), message: "" };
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
          rarity: game.rarity + TIER_POINTS[tier],
        },
        action.now,
        `Accepted: ${TIER_NAMES[tier]}, ${TIER_POINTS[tier]} points.`,
        `Question ${question + 1}: ${TIER_NAMES[tier]}`,
        { phase: "upgrade" }
      );
    }

    case "dotsGuessed": {
      const { guess, actual } = action;
      const dots = dotsScore(guess, actual);
      return advance(
        { ...game, dots },
        action.now,
        `There were ${actual} dots. ${dots} points.`,
        `Dots: guessed ${guess}, actual ${actual}`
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
        `Skipped. +${SKIP_PENALTIES[game.round]} seconds`,
        `Round ${game.round + 1}: skipped`,
        { penalty: SKIP_PENALTIES[game.round] }
      );

    default:
      return game;
  }
}

export function finalScores(game) {
  const speed = speedScore(game.clock);
  return {
    speed,
    rarity: game.rarity,
    dots: game.dots,
    total: speed + game.rarity + game.dots,
  };
}
