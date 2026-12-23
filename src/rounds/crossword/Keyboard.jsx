import { useRef } from "react";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

// The phone's own keyboard would cover the puzzle, so touch screens get this one.
export default function Keyboard({ onLetter, onErase }) {
  // Keys act as the finger lands, which keeps up with two fast thumbs. The click that
  // follows is ignored, but a click alone (from a screen reader) still counts.
  const pressed = useRef(null);
  const key = (name, act) => ({
    type: "button",
    onPointerDown: (e) => {
      e.preventDefault();
      pressed.current = name;
      act();
    },
    onMouseDown: (e) => e.preventDefault(), // focus stays on the grid
    onClick: () => {
      if (pressed.current !== name) act();
      pressed.current = null;
    },
  });

  return (
    <div className="cw-keyboard" role="group" aria-label="Keyboard">
      {ROWS.map((row, i) => (
        <div key={row}>
          {[...row].map((letter) => (
            <button key={letter} {...key(letter, () => onLetter(letter))}>
              {letter}
            </button>
          ))}
          {i === 2 && (
            <button className="wide" aria-label="Backspace" {...key("erase", onErase)}>
              <svg viewBox="0 0 11 7" shapeRendering="crispEdges" aria-hidden="true">
                <path d="M3 0h8v7H3V6H2V5H1V4H0V3h1V2h1V1h1zM5 1v1h1v1h1v1H6v1H5v1h1V5h1V4h1v1h1v1h1V5H9V4H8V3h1V2h1V1H9v1H8v1H7V2H6V1z" fillRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
