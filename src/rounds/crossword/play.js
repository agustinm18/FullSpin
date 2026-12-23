// The rules of play for one crossword, with no React in them.
import { DIRECTIONS, numbered, squaresOf } from "../../lib/crossword.js";

export const DIRECTION_NAMES = { across: "Across", down: "Down", diagonal: "Diagonal", rising: "Rising" };

const keyOf = (row, col) => `${row},${col}`;

// Turns the stored puzzle into squares and words that point at each other.
export function buildBoard(puzzle) {
  const words = numbered(puzzle).map((word) => ({
    ...word,
    keys: squaresOf(word).map(([row, col]) => keyOf(row, col)),
  }));
  const squares = {};
  words.forEach((word, w) => {
    squaresOf(word).forEach(([row, col], i) => {
      const key = keyOf(row, col);
      squares[key] ??= { key, row, col, answer: word.answer[i], words: [], arrows: [] };
      squares[key].words.push(w);
      if (i > 0) return;
      squares[key].number = word.number;
      if (word.dir === "diagonal" || word.dir === "rising") squares[key].arrows.push(word.dir);
    });
  });
  return { words, squares, keys: Object.keys(squares) };
}

export function newGame(board) {
  return { letters: {}, revealed: {}, word: 0, at: board.words[0].keys[0], hints: 0 };
}

export const isFilled = (game, keys) => keys.every((key) => game.letters[key]);
export const countWrong = (board, game) =>
  board.keys.filter((key) => game.letters[key] !== board.squares[key].answer).length;

// The list from just after position i, going round the end. Item i itself comes last.
const after = (list, i) => [...list.slice(i + 1), ...list.slice(0, i + 1)];

function openWord(board, game, word) {
  const { keys } = board.words[word];
  return { ...game, word, at: keys.find((key) => !game.letters[key]) ?? keys[0] };
}

function openSquare(board, game, at, dir) {
  const { words } = board.squares[at];
  if (words.includes(game.word)) return { ...game, at };
  // A new word has to be picked: one that runs the way the player moved,
  // or one that still has empty squares.
  const word =
    words.find((w) => board.words[w].dir === dir) ??
    words.find((w) => !isFilled(game, board.words[w].keys)) ??
    words[0];
  return { ...game, at, word };
}

// Where the cursor goes once a letter has been put in.
function moveOn(board, game, wasFilled) {
  const { keys } = board.words[game.word];
  const i = keys.indexOf(game.at);
  // Fixing a letter in a full word: just step along it.
  if (wasFilled) return { ...game, at: keys[Math.min(i + 1, keys.length - 1)] };

  const empty = after(keys, i).find((key) => !game.letters[key]);
  if (empty) return { ...game, at: empty };

  const order = after([...board.words.keys()], game.word);
  const next = order.find((w) => !isFilled(game, board.words[w].keys));
  return next === undefined ? game : openWord(board, game, next);
}

function typeLetter(board, game, letter) {
  const wasFilled = isFilled(game, board.words[game.word].keys);
  const letters = game.revealed[game.at] ? game.letters : { ...game.letters, [game.at]: letter };
  return moveOn(board, { ...game, letters }, wasFilled);
}

function erase(board, game) {
  if (game.letters[game.at] && !game.revealed[game.at]) {
    const letters = { ...game.letters };
    delete letters[game.at];
    return { ...game, letters };
  }
  const { keys } = board.words[game.word];
  return { ...game, at: keys[Math.max(0, keys.indexOf(game.at) - 1)] };
}

// The nearest square that way. Being off to the side counts double, so the
// cursor prefers a straight line but can still hop over a gap in the shape.
function arrow(board, game, dir, sign) {
  const [dRow, dCol] = DIRECTIONS[dir];
  const here = board.squares[game.at];
  let best = null;
  let bestCost = Infinity;
  for (const key of board.keys) {
    const row = board.squares[key].row - here.row;
    const col = board.squares[key].col - here.col;
    const ahead = (row * dRow + col * dCol) * sign;
    const cost = ahead + 2 * Math.abs(row * dCol + col * dRow);
    if (ahead > 0 && cost < bestCost) [best, bestCost] = [key, cost];
  }
  return best ? openSquare(board, game, best, dir) : game;
}

function reveal(board, game) {
  const needsHelp = (key) => game.letters[key] !== board.squares[key].answer;
  const { keys } = board.words[game.word];
  // This square, then the rest of its word. If all of that is right, help
  // elsewhere, so the button never gives away that a word is correct for free.
  const i = keys.indexOf(game.at);
  const others = after([...board.words.keys()], game.word).flatMap((w) => board.words[w].keys);
  const at = [game.at, ...after(keys, i), ...others].find(needsHelp);
  if (!at) return game;
  const opened = openSquare(board, game, at);
  const wasFilled = isFilled(game, board.words[opened.word].keys);
  return moveOn(
    board,
    {
      ...opened,
      letters: { ...game.letters, [at]: board.squares[at].answer },
      revealed: { ...game.revealed, [at]: true },
      hints: game.hints + 1,
    },
    wasFilled
  );
}

function cycle(board, game) {
  const { words } = board.squares[game.at];
  return { ...game, word: words[(words.indexOf(game.word) + 1) % words.length] };
}

// One move by the player. Always returns a game, changed or not.
export function play(board, game, move) {
  switch (move.type) {
    case "letter":
      return typeLetter(board, game, move.letter);
    case "erase":
      return erase(board, game);
    case "arrow":
      return arrow(board, game, move.dir, move.sign);
    case "tap":
      return move.key === game.at ? cycle(board, game) : openSquare(board, game, move.key);
    case "cycle":
      return cycle(board, game);
    case "word":
      return openWord(board, game, move.word);
    case "step":
      return openWord(board, game, (game.word + move.by + board.words.length) % board.words.length);
    case "reveal":
      return reveal(board, game);
    default:
      return game;
  }
}
