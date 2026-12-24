import { useEffect, useRef } from "react";
import { easeInOut, travelMs } from "../scene/timing.js";

// How far the last round took you, counting up as the planet turns.
export default function Distance({ leg }) {
  const ref = useRef(null);
  const degrees = Math.round(leg.degrees);

  useEffect(() => {
    const began = performance.now();
    // Done a little before the planet stops, to leave time to read it
    const ms = travelMs(leg.degrees) * 0.75;
    let frame = requestAnimationFrame(function step(now) {
      if (!ref.current) return; // already gone from the page
      const k = Math.min(1, Math.max(0, now - began) / ms);
      ref.current.textContent = `+${Math.round(degrees * easeInOut(k))}°`;
      if (k < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [leg, degrees]);

  return (
    <p className="distance">
      <span className="visually-hidden">{degrees} degrees further, </span>
      <b ref={ref} aria-hidden="true">
        +0°
      </b>
      {leg.points} points
    </p>
  );
}
