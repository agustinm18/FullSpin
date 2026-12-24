import { useEffect, useRef } from "react";
import { lapProgress } from "../scene/timing.js";

// Counts up in step with the planet turning behind it, then calls onLanded.
export default function LapCount({ degrees, jetpack, onLanded }) {
  const ref = useRef(null);

  useEffect(() => {
    const began = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      if (!ref.current) return; // already gone from the page
      const k = lapProgress(Math.max(0, now - began), jetpack);
      ref.current.textContent = `${Math.floor(degrees * k)}°`;
      if (k < 1) frame = requestAnimationFrame(step);
      else onLanded();
    });
    return () => cancelAnimationFrame(frame);
  }, [degrees, jetpack, onLanded]);

  return (
    <>
      <span className="visually-hidden">{degrees}°</span>
      <span ref={ref} aria-hidden="true">
        0°
      </span>
    </>
  );
}
