// Small pixel pictures of the rounds. One letter is one pixel.
const COLORS = {
  Y: "#ffc65c", T: "#4be8c0", V: "#d58bff", B: "#5cc8ff",
  W: "#f0f5ff", O: "#ff8552", o: "#ffd0b0", N: "#6f8bc9",
};

const ICONS = {
  groups: [
    ".YYY..TTT..",
    "YYYYYTTTTT.",
    "YYYYYTTTTT.",
    "YYYYYTTTTT.",
    ".YYY..TTT..",
    ".VVV..BBB..",
    "VVVVVBBBBB.",
    "VVVVVBBBBB.",
    "VVVVVBBBBB.",
    ".VVV..BBB..",
  ],
  question: [
    "..WWWWWW..",
    ".WWWWWWWW.",
    ".WWW..WWW.",
    "......WWW.",
    "....WWWW..",
    "...WWWW...",
    "...WWW....",
    "..........",
    "...OOO....",
    "...OOO....",
  ],
  dots: [
    ".oO.....oO.",
    ".OO.....OO.",
    "....oO.....",
    "....OO.....",
    ".........oO",
    "oO.......OO",
    "OO..oO.....",
    "....OO.....",
    ".oO.....oO.",
    ".OO.....OO.",
  ],
  crossword: [
    "WWW.NNN....",
    "WWW.NNN....",
    "WWW.NNN....",
    "...........",
    "....WWW.NNN",
    "....WWW.NNN",
    "....WWW.NNN",
    "...........",
    "NNN.....WWW",
    "NNN.....WWW",
    "NNN.....WWW",
  ],
};

// In round order, to match ROUND_NAMES in lib/game.js
const ORDER = ["groups", "question", "dots", "question", "crossword", "question"];

export default function RoundIcon({ round }) {
  const rows = ICONS[ORDER[round]];
  const width = rows[0].length;
  return (
    <svg className="icon" viewBox={`0 0 ${width} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => COLORS[ch] && <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" fill={COLORS[ch]} />)
      )}
    </svg>
  );
}
