// Checks the spelling help: the hand-written mistypings in src/data/typos.js, then the automatic
// matching in src/lib/closest.js.
import { QUESTIONS } from "../src/data/questions.js";
import { TYPOS } from "../src/data/typos.js";
import { findAnswer, suggestAnswer } from "../src/lib/answers.js";
import { plain } from "../src/lib/plain.js";

const EACH = 4; // mistypings per answer
const problems = [];

for (const [answer, list] of Object.entries(TYPOS)) {
  const typos = list.split(", ");
  if (new Set(typos.map(plain)).size !== EACH) problems.push(`"${answer}" needs ${EACH} different mistypings: ${list}`);

  // The same answer can be in several questions, so test each one that has it.
  const homes = QUESTIONS.filter((q) => q.tiers.flat().some((a) => plain(a) === plain(answer)));
  if (!homes.length) problems.push(`"${answer}" isn't an answer to any question`);
  for (const typo of typos) {
    const say = (what) => problems.push(`"${typo}" for "${answer}" ${what}`);
    // Some questions accept a spelling that others don't, which is fine: the accepted one wins.
    const asked = homes.filter((question) => !findAnswer(question, typo));
    if (homes.length && !asked.length) say("is already accepted, so it is never needed");
    for (const question of asked) {
      const suggested = suggestAnswer(question, typo);
      if (plain(suggested ?? "") !== plain(answer)) say(`leads to "${suggested}" (${question.text})`);
    }
  }
}

// The automatic matching: what each word typed for a question should lead to. null means no suggestion.
const EXPECTED = [
  ["landlocked", { switzreland: "switzerland", mongolai: "mongolia", nigeria: null, australia: null }],
  ["double letter", { hippopotomos: "hippopotamus", girafffe: "giraffe", chicken: null, mouse: null }],
  ["Shakespeare", { "king lera": "king lear", "henry vii": null, "romeo and julet": "romeo and juliet" }],
  ["dog breed", { "germn shepherd": "german shepherd", "cat terrier": null, doberamn: "doberman" }],
  ["chemical element", { silevr: "silver", magnesum: "magnesium", steel: null }],
];
for (const [topic, cases] of EXPECTED) {
  const question = QUESTIONS.find((q) => q.text.includes(topic));
  for (const [typed, answer] of Object.entries(cases)) {
    const suggested = suggestAnswer(question, typed);
    if (suggested !== answer) problems.push(`"${typed}" (${topic}) leads to "${suggested}", not "${answer}"`);
  }
}

console.log(`${Object.keys(TYPOS).length} answers have ${EACH} hand-written mistypings. Automatic matching covers every question.`);
if (problems.length) console.log(`Problems:\n${problems.join("\n")}`);
process.exitCode = problems.length ? 1 : 0;
