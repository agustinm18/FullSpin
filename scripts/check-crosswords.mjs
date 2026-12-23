// Checks every crossword, live and draft, against the house rules and prints each one.
// Run: node scripts/check-crosswords.mjs   (exits 1 if anything is wrong)
import { CROSSWORDS, CROSSWORD_DRAFTS } from "../src/data/crosswords.js";
import { DIRECTIONS, squaresOf, numbered } from "../src/lib/crossword.js";

const MAX_SIZE = 9;
const SQUARES = [20, 34];
const WORDS = [7, 10];
const MIN_CROSSED = 0.6;
const MAX_CLUE = 60;
const SLANTED = ["diagonal", "rising"];

// The game stays clear of religion. This catches the obvious words; still read every clue.
const RELIGIOUS = `god goddess deity divine holy sacred saint angel devil demon satan heaven hell sin soul
  spirit faith bless blessing pray prayer worship hymn psalm gospel bible scripture koran quran torah sermon
  preach preacher priest pastor minister bishop pope cardinal nun monk abbey clergy rabbi imam church chapel
  temple mosque synagogue shrine altar cathedral mass baptism baptize alms cult creed religion religious
  jesus christ christian catholic islam muslim jewish hindu buddha allah moses noah eve easter lent advent
  christmas ramadan passover hanukkah mary amen lord prophet miracle heavenly angelic oath`.split(/\s+/);
const RELIGIOUS_WORD = new RegExp(`\\b(${RELIGIOUS.join("|")})(s|es)?\\b`, "i");

const key = (row, col) => `${row},${col}`;

// Every horizontal and vertical run of two or more letters, as "row,col,dir,LETTERS".
function runsIn(grid) {
  const letterAt = (row, col) => (/[A-Z]/.test(grid[row]?.[col] ?? "") ? grid[row][col] : "");
  const runs = [];
  for (const dir of ["across", "down"]) {
    const [dRow, dCol] = DIRECTIONS[dir];
    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[0].length; col++) {
        if (!letterAt(row, col) || letterAt(row - dRow, col - dCol)) continue;
        let letters = "";
        for (let r = row, c = col; letterAt(r, c); r += dRow, c += dCol) letters += letterAt(r, c);
        if (letters.length > 1) runs.push([row, col, dir, letters].join());
      }
    }
  }
  return runs;
}

// How many words can be reached from the first one by stepping through shared squares.
function connectedCount(squareLists) {
  const seen = new Set([0]);
  for (const current of seen) {
    squareLists.forEach((squares, i) => {
      if (squares.some((s) => squareLists[current].includes(s))) seen.add(i);
    });
  }
  return seen.size;
}

function check(puzzle) {
  const problems = [];
  const expect = (ok, message) => ok || problems.push(message);
  const { name, grid, words } = puzzle;
  const width = grid[0].length;

  expect(name?.trim(), "has no name");
  expect(grid.length <= MAX_SIZE && width <= MAX_SIZE, "grid is larger than 9 x 9");
  expect(grid.every((line) => line.length === width), "grid rows differ in length");
  expect(grid.every((line) => /^[A-Z.]+$/.test(line)), "grid has something other than A-Z and .");
  const edges = [grid[0], grid.at(-1), grid.map((l) => l[0]).join(""), grid.map((l) => l.at(-1)).join("")];
  expect(edges.every((edge) => /[A-Z]/.test(edge)), "grid has an empty outer row or column");
  expect(grid.join("").includes("."), "shape is a plain rectangle");

  // Words against the grid.
  const uses = new Map();
  for (const word of words) {
    const { answer, clue, dir } = word;
    expect(DIRECTIONS[dir], `${answer}: unknown direction ${dir}`);
    expect(/^[A-Z]{3,}$/.test(answer), `${answer}: must be 3 or more capital letters`);
    expect(clue && clue === clue.trim() && clue.length <= MAX_CLUE, `${answer}: clue missing, untrimmed or over ${MAX_CLUE}`);
    const religious = `${answer} ${clue}`.match(RELIGIOUS_WORD);
    expect(!religious, `${answer}: religious word "${religious?.[0]}"`);
    expect(!new RegExp(`\\b${answer}\\b`, "i").test(clue), `${answer}: clue contains the answer`);
    squaresOf(word).forEach(([row, col], i) => {
      expect(grid[row]?.[col] === answer[i], `${answer}: does not match the grid at ${row},${col}`);
      uses.set(key(row, col), (uses.get(key(row, col)) ?? 0) + 1);
    });
  }
  expect(new Set(words.map((w) => w.answer)).size === words.length, "repeats an answer");

  // Grid against the words.
  const squares = grid.flatMap((line, row) => [...line].flatMap((ch, col) => (ch === "." ? [] : [key(row, col)])));
  const crossed = squares.filter((s) => uses.get(s) > 1).length;
  for (const square of squares) expect(uses.has(square), `square ${square} is in no word`);
  const straight = words.filter((w) => !SLANTED.includes(w.dir));
  const listed = new Set(straight.map((w) => [w.row, w.col, w.dir, w.answer].join()));
  const runs = runsIn(grid);
  for (const run of runs) expect(listed.has(run), `run is not a listed word: ${run}`);
  for (const word of listed) expect(runs.includes(word), `word is not a whole run: ${word}`);

  // Crossings.
  const squareLists = words.map((w) => squaresOf(w).map(([row, col]) => key(row, col)));
  words.forEach((w, i) => expect(squareLists[i].some((s) => uses.get(s) > 1), `${w.answer}: crosses nothing`));
  expect(connectedCount(squareLists) === words.length, "words are not all connected");
  expect(crossed / squares.length >= MIN_CROSSED, `only ${crossed} of ${squares.length} squares are crossed`);

  // Size.
  const slanted = words.length - straight.length;
  expect(squares.length >= SQUARES[0] && squares.length <= SQUARES[1], `${squares.length} squares, want ${SQUARES.join("-")}`);
  expect(words.length >= WORDS[0] && words.length <= WORDS[1], `${words.length} words, want ${WORDS.join("-")}`);
  expect(slanted >= 1, "has no diagonal word");

  const percent = Math.round((100 * crossed) / squares.length);
  const stats = `${width} x ${grid.length}, ${squares.length} squares, ${words.length} words, ${slanted} slanted, ${percent}% crossed`;
  return { problems, stats };
}

function print(puzzle, label, stats) {
  console.log(`\n${label}: ${puzzle.name} (${stats})\n`);
  for (const line of puzzle.grid) console.log("   " + [...line].map((ch) => (ch === "." ? "·" : ch)).join(" "));
  console.log();
  for (const w of numbered(puzzle)) console.log(`   ${String(w.number).padStart(2)} ${w.dir.padEnd(9)}${w.answer.padEnd(10)}${w.clue}`);
}

let failures = 0;
const fail = (message) => {
  failures++;
  console.log(`   PROBLEM: ${message}`);
};

const all = [
  ...CROSSWORDS.map((puzzle, i) => ({ puzzle, label: `Live ${i + 1}` })),
  ...CROSSWORD_DRAFTS.map((puzzle, i) => ({ puzzle, label: `Draft ${i + 1}` })),
];
const shapes = new Map();
const names = new Map();
const answers = new Map();

for (const { puzzle, label } of all) {
  const { problems, stats } = check(puzzle);
  print(puzzle, label, stats);
  problems.forEach(fail);

  const shape = puzzle.grid.join("\n").replace(/[A-Z]/g, "#");
  if (shapes.has(shape)) fail(`same shape as ${shapes.get(shape)}`);
  if (names.has(puzzle.name)) fail(`same name as ${names.get(puzzle.name)}`);
  shapes.set(shape, label);
  names.set(puzzle.name, label);
  for (const { answer } of puzzle.words) answers.set(answer, [...(answers.get(answer) ?? []), label]);
}

// Repeats across puzzles are allowed, but worth knowing about.
const repeats = [...answers].filter(([, labels]) => new Set(labels).size > 1);
console.log(`\nAnswers used in more than one puzzle: ${repeats.map(([a, l]) => `${a} (${l.join(", ")})`).join("; ") || "none"}`);
console.log(failures ? `\n${failures} problem(s).` : `\nAll ${all.length} crosswords pass.`);
process.exit(failures ? 1 : 0);
