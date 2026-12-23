// Shared rules for crosswords, used by the round and by the checker.
export const DIRECTIONS = {
  across: [0, 1],
  down: [1, 0],
  diagonal: [1, 1],
  rising: [-1, 1],
};

// Squares of one word, in reading order: [[row, col], ...]
export const squaresOf = ({ row, col, dir, answer }) =>
  [...answer].map((_, i) => [row + DIRECTIONS[dir][0] * i, col + DIRECTIONS[dir][1] * i]);

// Adds numbers the usual way: top to bottom, left to right. Words that start on the
// same square share a number.
export function numbered(puzzle) {
  const starts = [...new Set(puzzle.words.map((w) => w.row * 100 + w.col))].sort((a, b) => a - b);
  return puzzle.words
    .map((w) => ({ ...w, number: starts.indexOf(w.row * 100 + w.col) + 1 }))
    .sort((a, b) => a.number - b.number);
}
