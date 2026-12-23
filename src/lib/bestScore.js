// One best score per day. The number is the maximum score, so bests from an
// older scale are never compared.
const keyFor = (day) => `fullspinBest3100:${day}`;

export function loadBest(day) {
  try {
    return Number(localStorage.getItem(keyFor(day))) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(day, score) {
  try {
    localStorage.setItem(keyFor(day), score);
  } catch {
    // Storage can be blocked. The game still works without it.
  }
}
