import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { drawBeam, paintGalaxy, sweep, twinkle } from "./galaxy.js";
import Arrow from "./Arrow.jsx";
import { DIRECTION_NAMES } from "./play.js";

export const SWEEP_MS = 600;

const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// What a screen reader says for a square: its place, its letter, then the active clue.
function describe(square, game, word) {
  const letter = game.letters[square.key];
  const parts = [
    `Row ${square.row + 1}, column ${square.col + 1}`,
    letter ? `${letter}${game.revealed[square.key] ? ", revealed" : ""}` : "empty",
  ];
  const place = word.keys.indexOf(square.key);
  if (place >= 0) {
    parts.push(`${word.number} ${DIRECTION_NAMES[word.dir]}, letter ${place + 1} of ${word.keys.length}`, word.clue);
  } else if (square.number) parts.push(`start of ${square.number}`);
  return parts.join(". ");
}

// The galaxy, the beam and the letters, stacked.
export default function Board({ ref, name, board, game, rows, cols, solved, onTap, onFocus }) {
  const sky = useRef(null);
  const beam = useRef(null);
  const painted = useRef(null);
  const [n, setN] = useState(0); // canvas pixels across one square
  const word = board.words[game.word];

  // The page's CSS decides how big a square is. Follow it.
  useLayoutEffect(() => {
    const box = sky.current;
    const measure = () => {
      const pixel = parseFloat(getComputedStyle(box).getPropertyValue("--p")) || 2;
      setN(Math.round(box.getBoundingClientRect().width / cols / pixel));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    return () => watch.disconnect();
  }, [cols]);

  useLayoutEffect(() => {
    if (!n) return;
    const squares = Object.values(board.squares);
    painted.current = paintGalaxy(sky.current, { name, squares, rows, cols, n });
  }, [name, board, rows, cols, n]);

  useLayoutEffect(() => {
    if (!n) return;
    const from = board.squares[word.keys[0]];
    const to = board.squares[word.keys.at(-1)];
    drawBeam(beam.current, { from, to, rows, cols, n });
  }, [board, word, rows, cols, n]);

  useEffect(() => {
    if (prefersStill()) return;
    if (!solved) {
      const id = setInterval(() => twinkle(painted.current, performance.now() / 1000), 150);
      return () => clearInterval(id);
    }
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const k = Math.min(1, Math.max(0, now - start) / SWEEP_MS);
      sweep(painted.current, k);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [solved]);

  const cell = (square) => {
    const { key, row, col, number, arrows } = square;
    const state = [
      "cw-cell",
      key === game.at && "at",
      word.keys.includes(key) && "in-word",
      game.revealed[key] && "revealed",
    ];
    return (
      <div
        key={key}
        id={`cw-${key}`}
        role="gridcell"
        aria-selected={key === game.at}
        aria-label={describe(square, game, word)}
        className={state.filter(Boolean).join(" ")}
        style={{ gridArea: `${row + 1} / ${col + 1}`, "--late": (col + rows - row) / (rows + cols) }}
        onClick={() => onTap(key)}
      >
        {number && <span className="cw-number">{number}</span>}
        {arrows.map((dir) => (
          <Arrow key={dir} dir={dir} className={dir} />
        ))}
        <span className="cw-letter">{game.letters[key]}</span>
      </div>
    );
  };

  const squares = Object.values(board.squares);
  return (
    <div
      ref={ref}
      className={`cw-board${solved ? " solved" : ""}`}
      role="grid"
      tabIndex={0}
      aria-label={`Crossword, ${board.words.length} words`}
      aria-describedby="cw-help"
      aria-activedescendant={`cw-${game.at}`}
      onFocus={onFocus}
    >
      <canvas ref={sky} className="cw-sky" aria-hidden="true" />
      <canvas ref={beam} className="cw-beam" aria-hidden="true" />
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} role="row" className="cw-row">
          {squares.filter((s) => s.row === row).sort((a, b) => a.col - b.col).map(cell)}
        </div>
      ))}
    </div>
  );
}
