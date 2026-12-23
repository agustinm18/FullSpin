// node scripts/check-groups.mjs [-v]
// Checks every matching set, and proves each has only one solution. -v prints them all.
import { GROUP_DRAFTS, GROUP_SETS } from "../src/data/groups.js";

const MAX_LETTERS = 11; // longer words don't fit a tile on a phone
const MIN_DECOYS = 3;
const same = (a, b) => a.toLowerCase() === b.toLowerCase();

// Every way to pick three words from a list
const trios = (list) =>
  list.flatMap((a, i) => list.slice(i + 1).flatMap((b, j) => list.slice(i + j + 2).map((c) => [a, b, c])));

// Every way to give each group three words that fit it, using no word twice
function solutions(groups, used = []) {
  const [first, ...rest] = groups;
  if (!first) return [[]];
  const free = [...first.words, ...first.decoys].filter((w) => !used.includes(w));
  return trios(free).flatMap((trio) => solutions(rest, [...used, ...trio]).map((others) => [trio, ...others]));
}

function problemsIn({ groups }) {
  const problems = [];
  const words = groups.flatMap((g) => g.words);
  if (groups.length !== 4) problems.push("needs four groups");
  if (words.some((a, i) => words.findIndex((b) => same(a, b)) !== i)) problems.push("uses a word twice");

  for (const { title, words: own, decoys } of groups) {
    if (!title) problems.push("has a group with no title");
    if (own.length !== 3) problems.push(`"${title}" needs three words`);
    if (new Set(decoys).size !== decoys.length) problems.push(`"${title}" lists a decoy twice`);
    for (const d of decoys) {
      if (own.includes(d)) problems.push(`"${title}" lists its own word "${d}" as a decoy`);
      else if (!words.includes(d)) problems.push(`"${title}" has the decoy "${d}", which isn't in the set`);
    }
  }
  for (const w of words) if (w.length > MAX_LETTERS) problems.push(`"${w}" is too long for a tile`);

  const decoyWords = new Set(groups.flatMap((g) => g.decoys));
  if (decoyWords.size < MIN_DECOYS) problems.push(`has ${decoyWords.size} decoy words, needs ${MIN_DECOYS}`);

  const found = solutions(groups);
  if (found.length !== 1) {
    const list = found.map((s) => s.map((trio) => trio.join("/")).join("  "));
    problems.push(`has ${found.length} solutions:\n     ${list.join("\n     ")}`);
  }
  return problems;
}

const sets = [...GROUP_SETS, ...GROUP_DRAFTS];
let bad = 0;
sets.forEach((set, i) => {
  const name = i < GROUP_SETS.length ? `Set ${i + 1}` : `Draft ${i - GROUP_SETS.length + 1}`;
  if (process.argv.includes("-v")) {
    console.log(`${name}: ${set.groups.map((g) => `${g.title}: ${g.words.join(", ")}`).join(" | ")}`);
  }
  const problems = problemsIn(set);
  bad += problems.length;
  for (const p of problems) console.log(`${name} ${p}`);
});
console.log(
  bad
    ? `\n${bad} problems in the matching sets.`
    : `${GROUP_SETS.length} matching sets and ${GROUP_DRAFTS.length} drafts: no problems, one solution each.`
);
process.exitCode = bad ? 1 : 0;
