import { useEffect, useState } from "react";
import { COUNT_MS } from "../scene/timing.js";

export default function Countdown({ jetpack }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const id = setInterval(() => setCount((c) => Math.max(0, c - 1)), COUNT_MS / 3);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="between low" role="status">
      <p>{jetpack ? "Final rocket jump" : "No jetpack. Final dash on foot"}</p>
      <p className="count" key={count}>
        {count || (jetpack ? "Blast off" : "Run")}
      </p>
    </div>
  );
}
