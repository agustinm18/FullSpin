import { CROSSWORDS } from "../data/crosswords.js";
import { GROUP_SETS } from "../data/groups.js";
import { QUESTIONS } from "../data/questions.js";
import { makeDots } from "./makeDots.js";
import { seededRandom, shuffle } from "./random.js";
import { QUESTIONS_PER_DAY } from "./scoring.js";

// Puzzles change at midnight on the US East Coast, for everyone in the world.
// This zone follows daylight saving, so it is midnight in New York all year.
const ZONE = "America/New_York";
export const FIRST_DAY = "2026-12-21"; // puzzle number 1
const DAY_MS = 86400000;

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const eastern = (date) =>
  Object.fromEntries(clock.formatToParts(date).map((p) => [p.type, p.value]));

// "2026-12-21"
export function todayKey(now = new Date()) {
  const t = eastern(now);
  return `${t.year}-${t.month}-${t.day}`;
}

export function msToNextPuzzle(now = new Date()) {
  const t = eastern(now);
  const gone = (Number(t.hour) * 3600 + Number(t.minute) * 60 + Number(t.second)) * 1000 + now.getMilliseconds();
  let left = DAY_MS - gone;
  // The two days a year when the clocks change are 23 or 25 hours long.
  const hour = Number(eastern(new Date(now.getTime() + left)).hour);
  if (hour === 23) left += 3600000;
  if (hour === 1) left -= 3600000;
  return left;
}

const utc = (key) => Date.parse(`${key}T00:00:00Z`);
export const addDays = (key, n) => new Date(utc(key) + n * DAY_MS).toISOString().slice(0, 10);
export const dayNumber = (key) => Math.max(1, Math.round((utc(key) - utc(FIRST_DAY)) / DAY_MS) + 1);

// "Monday, December 21"
export const longDate = (key) =>
  new Date(utc(key)).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" });

const queue = QUESTIONS.filter((q) => !q.on);
const datedFor = (key) => QUESTIONS.filter((q) => q.on === key).slice(0, QUESTIONS_PER_DAY);

function questionsFor(key) {
  // How far the queue has moved: three a day, less any saved for a date
  let used = 0;
  for (let n = 1; n < dayNumber(key); n++) {
    used += QUESTIONS_PER_DAY - datedFor(addDays(FIRST_DAY, n - 1)).length;
  }
  const dated = datedFor(key);
  const fromQueue = Array.from(
    { length: QUESTIONS_PER_DAY - dated.length },
    (_, i) => queue[(used + i) % queue.length]
  );
  return [...fromQueue, ...dated];
}

// Everything for one day. The date is the seed, so everyone gets the same set.
export function puzzleFor(key) {
  const number = dayNumber(key);
  const { groups } = GROUP_SETS[(number - 1) % GROUP_SETS.length];
  return {
    key,
    number,
    groups,
    words: shuffle(groups.flatMap((g) => g.words), seededRandom(`${key} groups`)),
    questions: questionsFor(key),
    dots: makeDots(seededRandom(`${key} dots`)),
    crossword: CROSSWORDS[(number - 1) % CROSSWORDS.length],
  };
}
