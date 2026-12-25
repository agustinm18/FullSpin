import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { HINT_PENALTY } from "../lib/scoring.js";
import Arrow from "./crossword/Arrow.jsx";
import Board, { SWEEP_MS } from "./crossword/Board.jsx";
import Keyboard from "./crossword/Keyboard.jsx";
import { DIRECTION_NAMES, buildBoard, countWrong, isFilled, newGame, play } from "./crossword/play.js";
import "./crossword.css";

const ARROWS = {
  ArrowRight: { dir: "across", sign: 1 },
  ArrowLeft: { dir: "across", sign: -1 },
  ArrowDown: { dir: "down", sign: 1 },
  ArrowUp: { dir: "down", sign: -1 },
};
const keepFocus = (e) => e.preventDefault(); // a mouse press leaves the grid focused

// Props: puzzle (one of data/crosswords.js), send.
export default function Crossword({ puzzle, send }) {
  const board = useMemo(() => buildBoard(puzzle), [puzzle]);
  const [game, setGame] = useState(() => newGame(board));
  const [solved, setSolved] = useState(false);
  const latest = useRef(game); // fast typing must not read a stale game
  const solvedAt = useRef(0);
  const counted = useRef(false); // whether the number of wrong squares has been told
  const tabFree = useRef(false); // after Escape, Tab moves through the page as usual
  const grid = useRef(null);
  const list = useRef(null);
  const [touch] = useState(() => matchMedia("(pointer: coarse)").matches);

  const word = board.words[game.word];

  // Says once how many squares are wrong. After that only that something still is:
  // a fresh count after every change would show which squares are right.
  function sayWrong(wrong, hinted) {
    if (!counted.current) {
      const count = `${wrong} square${wrong === 1 ? " is" : "s are"} wrong.`;
      send({ type: "say", message: hinted ? `+${HINT_PENALTY} seconds. ${count}` : `All filled, but ${count}` });
    } else if (!hinted) send({ type: "say", message: "All filled, but not right yet." });
    counted.current = true;
  }

  function act(move) {
    const before = latest.current;
    if (solved || countWrong(board, before) === 0) return;
    const after = play(board, before, move);
    if (after === before) return;
    latest.current = after;
    setGame(after);

    const hinted = after.hints > before.hints;
    if (hinted) send({ type: "hint" });
    if (after.letters === before.letters) return;
    if (!isFilled(after, board.keys)) return;
    const wrong = countWrong(board, after);
    if (wrong) sayWrong(wrong, hinted);
    else {
      solvedAt.current = performance.now();
      setSolved(true);
    }
  }

  // Let the light cross the board, then finish. The time banked is when the last letter went in.
  const finish = useRef(null);
  finish.current = () => 
    send({ type: "crosswordSolved", hints: latest.current.hints, now: solvedAt.current });
  useEffect(() => {
    if (!solved) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => finish.current(), still ? 0 : SWEEP_MS + 60);
    return () => clearTimeout(id);
  }, [solved]);

  // Letters count wherever the focus is. Keys that also work buttons or move
  // around the page are only taken over while the grid has the focus.
  const onKey = useRef(null);
  onKey.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const inGrid = e.target === document.body || grid.current.contains(e.target);
    let move = null;
    if (/^[a-z]$/i.test(e.key)) move = e.repeat ? null : { type: "letter", letter: e.key.toUpperCase() };
    else if (e.key === "Backspace") move = { type: "erase" };
    else if (!inGrid) return;
    else if (e.key === "Escape") {
      tabFree.current = true;
      send({ type: "say", message: "Tab now leaves the puzzle." });
      return;
    } else if (e.key === "Tab") {
      if (tabFree.current) return;
      move = { type: "step", by: e.shiftKey ? -1 : 1 };
    } else if (e.key === " ") move = { type: "cycle" };
    else if (ARROWS[e.key]) move = { type: "arrow", ...ARROWS[e.key] };
    if (!move) return;
    e.preventDefault();
    if (tabFree.current) send({ type: "say", message: "" });
    tabFree.current = false;
    if (inGrid) grid.current.focus({ preventScroll: true });
    act(move);
  };
  useEffect(() => {
    const listen = (e) => onKey.current(e);
    addEventListener("keydown", listen);
    grid.current.focus({ preventScroll: true });
    return () => removeEventListener("keydown", listen);
  }, []);

  // Keep the active clue in view in the list, without moving the page.
  useLayoutEffect(() => {
    const box = list.current;
    const item = box?.children[game.word];
    if (!item) return;
    const above = item.offsetTop - box.scrollTop;
    if (above < 0) box.scrollTop = item.offsetTop;
    else if (above + item.offsetHeight > box.clientHeight) {
      box.scrollTop = item.offsetTop + item.offsetHeight - box.clientHeight;
    }
  }, [game.word]);

  const pick = (move) => {
    act(move);
    grid.current.focus({ preventScroll: true });
  };

  const rows = puzzle.grid.length;
  const cols = puzzle.grid[0].length;

  return (
    <div className={`cw${touch ? " touch" : ""}`} style={{ "--cols": cols, "--rows": rows }}>
      <header className="cw-head">
        <h2 className="prompt">
          Crossword: <span>{puzzle.name}</span>
        </h2>
        <button type="button" className="quiet" onMouseDown={keepFocus} onClick={() => act({ type: "reveal" })}>
          Reveal letter (+{HINT_PENALTY} s)
        </button>
      </header>

      <Board
        ref={grid}
        name={puzzle.name}
        board={board}
        game={game}
        rows={rows}
        cols={cols}
        solved={solved}
        onTap={(key) => pick({ type: "tap", key })}
        onFocus={() => (tabFree.current = false)}
      />

      <div className="cw-clue">
        <button type="button" aria-label="Previous clue" onMouseDown={keepFocus} onClick={() => act({ type: "step", by: -1 })}>
          <Arrow dir="across" className="back" />
        </button>
        <p aria-live="polite" className={word.clue.length > 56 ? "long" : ""}>
          <b>
            {word.number} {DIRECTION_NAMES[word.dir]} <Arrow dir={word.dir} />
            <span>{word.keys.length} letters</span>
          </b>
          {word.clue}
        </p>
        <button type="button" aria-label="Next clue" onMouseDown={keepFocus} onClick={() => act({ type: "step", by: 1 })}>
          <Arrow dir="across" />
        </button>
      </div>

      <ol className="cw-list" ref={list} aria-label="Clues">
        {board.words.map((w, i) => (
          <li key={i}>
            <button
              type="button"
              className={isFilled(game, w.keys) ? "filled" : ""}
              aria-current={i === game.word}
              onClick={() => pick({ type: "word", word: i })}
            >
              <b>{w.number}</b>
              <Arrow dir={w.dir} />
              <span className="visually-hidden">{DIRECTION_NAMES[w.dir]}: </span>
              <span>{w.clue}</span>
            </button>
          </li>
        ))}
      </ol>

      {touch && (
        <Keyboard onLetter={(letter) => act({ type: "letter", letter })} onErase={() => act({ type: "erase" })} />
      )}

      <p className="cw-help" id="cw-help">
        Space: switch direction. Tab: next word. Esc: let Tab leave.
      </p>
    </div>
  );
}
