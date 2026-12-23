import { useEffect, useState } from "react";
import { msToNextPuzzle } from "../lib/daily.js";

const two = (n) => String(n).padStart(2, "0");

export default function NextPuzzle() {
  const [left, setLeft] = useState(msToNextPuzzle);

  useEffect(() => {
    const id = setInterval(() => setLeft(msToNextPuzzle()), 1000);
    return () => clearInterval(id);
  }, []);

  const s = Math.floor(left / 1000);
  return (
    <p className="next-puzzle">
      New puzzles in{" "}
      <b>
        {Math.floor(s / 3600)}:{two(Math.floor(s / 60) % 60)}:{two(s % 60)}
      </b>
    </p>
  );
}
