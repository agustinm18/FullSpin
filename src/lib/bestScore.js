// The bests for each day, kept in this browser. The names of the keys change whenever the
// scoring does, so bests from an older scale are never compared.
const scoreKey = (day) => `fullspinBestRaw1000:${day}`;
const speedKey = (day) => `fullspinSpeedRun:${day}`;

function load(key) {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked. The game still works without it.
  }
}

export const loadBest = (day) => load(scoreKey(day));
export const saveBest = (day, score) => save(scoreKey(day), score);

// The fastest speed run with no skipped rounds, in seconds. 0 means none yet.
export const loadSpeedRun = (day) => load(speedKey(day));
export const saveSpeedRun = (day, seconds) => save(speedKey(day), seconds);
