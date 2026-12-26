import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./groups.css";

const SIZE = 3; // words in a group, and tiles in a row
const MISS_MS = 450; // how long a wrong trio stays red
const FINISH_MS = 900; // a moment to see the finished board in a speed run

const PROGRESS = ["", "One down, three to go.", "Two down, two to go."];
const ARROWS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -SIZE, ArrowDown: SIZE };

// Pixel stars for the tiles, painted once. Bright ones keep to the top and bottom edges,
// clear of the words. Each tile shows a different stretch of it.
const SKY = { width: 192, height: 18 };
let skyUrl;
function sky() {
  if (skyUrl) return skyUrl;
  const canvas = Object.assign(document.createElement("canvas"), SKY);
  const ctx = canvas.getContext("2d");
  for (let i = 0; i < 150; i++) {
    // Steps by irrational amounts, for an even scatter that never looks like a grid
    const x = Math.floor(((i * 0.618034) % 1) * SKY.width);
    const y = Math.floor(((i * 0.754878) % 1) * SKY.height);
    const nearEdge = y < 4 || y > SKY.height - 5;
    ctx.globalAlpha = nearEdge ? 0.25 + (i % 5) * 0.13 : 0.1;
    ctx.fillStyle = ["#ffffff", "#a9d2ff", "#ffd9b8"][i % 3];
    ctx.fillRect(x, y, 1, 1);
  }
  skyUrl = `url(${canvas.toDataURL()})`;
  return skyUrl;
}

const trioKey = (trio) => [...trio].sort().join("|");

// Props: groups [{ title, words: [3] }] x4, words (all 12, shuffled), speedRun, send.
export default function Groups({ groups, words, speedRun, send }) {
  const [picked, setPicked] = useState([]);
  const [solved, setSolved] = useState([]); // group numbers, in the order they were found
  const [missed, setMissed] = useState([]); // the wrong trio, while it shakes
  const [skyImage] = useState(sky);
  const tried = useRef(new Set());
  const finishedAt = useRef(0);
  const tiles = useRef(null);
  const moveFocus = useRef(false);

  const groupOf = (word) => groups.findIndex((g) => g.words.includes(word));
  const left = words.filter((word) => !solved.includes(groupOf(word)));
  const done = solved.length === groups.length;

  useEffect(() => {
    if (!missed.length) return;
    const id = setTimeout(() => setMissed([]), MISS_MS);
    return () => clearTimeout(id);
  }, [missed]);

  // The time banked is when the last group was found, so reading the board costs nothing.
  const finish = () => send({ type: "groupsSolved", now: finishedAt.current });

  // A speed run moves on by itself. Otherwise the player presses Continue.
  useEffect(() => {
    if (!done || !speedRun) return;
    const id = setTimeout(finish, FINISH_MS);
    return () => clearTimeout(id);
  }, [done]);

  // The tile just pressed is gone, so keyboard players carry on from the first one left.
  useLayoutEffect(() => {
    if (moveFocus.current) tiles.current?.querySelector("button")?.focus({ preventScroll: true });
    moveFocus.current = false;
  }, [solved]);

  const check = (trio) => {
    const homes = trio.map(groupOf);
    const different = new Set(homes).size;

    if (different === 1) {
      const found = [...solved, homes[0]];
      moveFocus.current = true;
      setMissed([]);
      if (found.length < groups.length - 1) {
        setSolved(found);
        send({ type: "say", message: PROGRESS[found.length] });
      } else {
        // Three found: the last three words can only go together.
        finishedAt.current = performance.now();
        setSolved([...found, groups.findIndex((_, i) => !found.includes(i))]);
        if (speedRun) send({ type: "say", message: "All four groups found." });
        else {
          const message = "All four groups found. The clock is paused.";
          send({ type: "stopClock", now: finishedAt.current, message });
        }
      }
      return;
    }

    setMissed(trio);
    if (tried.current.has(trioKey(trio))) {
      send({ type: "say", message: "You already tried those three." });
    } else {
      tried.current.add(trioKey(trio));
      send({ type: "wrongGroup", close: different === 2 });
    }
  };

  const press = (word) => {
    if (picked.includes(word)) return setPicked(picked.filter((w) => w !== word));
    const trio = [...picked, word];
    if (trio.length < SIZE) return setPicked(trio);
    setPicked([]);
    check(trio);
  };

  const onKeyDown = (e) => {
    // Holding Enter must not flick a tile on and off.
    if (e.repeat && e.key === "Enter") e.preventDefault();
    if (!ARROWS[e.key]) return;
    e.preventDefault();
    const all = [...tiles.current.children];
    all[all.indexOf(document.activeElement) + ARROWS[e.key]]?.focus();
  };

  const tileClass = (word) => {
    if (picked.includes(word)) return "tile picked";
    return missed.includes(word) ? "tile missed" : "tile";
  };

  return (
    <div className={done ? "groups done" : "groups"} style={{ "--sky": skyImage }}>
      <div className="groups-top">
        <p className="prompt">Sort these into four groups of three.</p>
        <div className="pips" aria-hidden="true">
          {Array.from({ length: SIZE }, (_, i) => (
            <i key={i} className={i < picked.length ? "on" : ""} />
          ))}
        </div>
      </div>

      {solved.length > 0 && (
        <ul className="found" aria-label="Groups found">
          {solved.map((g) => (
            <li key={g} className={`found-${g}`}>
              <b>{groups[g].title}</b>
              <span>{groups[g].words.join(", ")}</span>
            </li>
          ))}
        </ul>
      )}

      {!done && (
        <div className="tiles" ref={tiles} role="group" aria-label="Words" onKeyDown={onKeyDown}>
          {left.map((word) => (
            <button
              key={word}
              className={tileClass(word)}
              aria-pressed={picked.includes(word)}
              style={{ "--shift": `${words.indexOf(word) * -47}px` }}
              onClick={() => press(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}

      {done && !speedRun && (
        <button
          className="start"
          autoFocus
          onClick={finish}
          // Holding Enter from the last tile must not skip the finished board.
          onKeyDown={(e) => e.repeat && e.preventDefault()}
        >
          Continue
        </button>
      )}
    </div>
  );
}
