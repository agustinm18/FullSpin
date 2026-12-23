// npm run schedule [days]
// Checks the questions, then prints the calendar from today. `npm run check` also checks
// the matching sets and crosswords.
import { CROSSWORDS, CROSSWORD_DRAFTS } from "../src/data/crosswords.js";
import * as batches from "../src/data/drafts/index.js";
import { GROUP_DRAFTS, GROUP_SETS } from "../src/data/groups.js";
import { QUESTIONS } from "../src/data/questions.js";
import { addDays, puzzleFor, todayKey } from "../src/lib/daily.js";
import { matcher } from "../src/lib/answers.js";

const DRAFTS = Object.values(batches).flat();
const problems = [];
for (const { text, tiers, aliases = {}, optional, on } of [...QUESTIONS, ...DRAFTS]) {
  const say = (what) => problems.push(`${text} ${what}`);
  const same = matcher(optional);
  const all = tiers.flat().map(same);
  if (tiers.length !== 4 || tiers.some((t) => !t.length)) say("needs four tiers with answers in each");
  if (tiers[3]?.length !== 1) say("needs exactly one universal answer");
  for (const a of new Set(all.filter((a, i) => all.indexOf(a) !== i))) say(`lists "${a}" twice`);
  for (const [from, to] of Object.entries(aliases)) {
    if (!all.includes(same(to))) say(`has an alias to "${to}", which isn't an answer`);
    if (all.includes(same(from)) && same(from) !== same(to)) say(`has "${from}" as both an answer and an alias`);
  }
  if (on && !/^\d{4}-\d\d-\d\d$/.test(on)) say(`has a bad date: ${on}`);
}
const days = Number(process.argv[2]) || 14;
const seen = new Set();
let key = todayKey();
for (let i = 0; i < days; i++, key = addDays(key, 1)) {
  const day = puzzleFor(key);
  console.log(`\n#${day.number}  ${key}   ${day.dots.length} dots, crossword: ${day.crossword.name}, groups: ${day.groups.map((g) => g.title).join(" / ")}`);
  for (const q of day.questions) {
    console.log(`   ${q.on ? "* " : "- "}${q.text}${seen.has(q) ? "  (repeat)" : ""}`);
    seen.add(q);
  }
}
const dated = QUESTIONS.filter((q) => q.on).length;
console.log(`\n${QUESTIONS.length} questions (${dated} saved for a date), about ${Math.floor(QUESTIONS.length / 3)} days without a repeat. ${DRAFTS.length} drafts waiting.`);
console.log(`${GROUP_SETS.length} matching sets live, ${GROUP_DRAFTS.length} drafts. ${CROSSWORDS.length} crosswords live, ${CROSSWORD_DRAFTS.length} drafts.`);
console.log(problems.length ? `\nProblems:\n${problems.join("\n")}` : "\nNo problems found.");
process.exitCode = problems.length ? 1 : 0;
