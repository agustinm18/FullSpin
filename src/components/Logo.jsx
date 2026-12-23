import { useEffect, useRef } from "react";
import { prefersStill } from "../scene/timing.js";

// The title, with the S drawn as a small turning Earth.
const SIZE = 25; // pixels across the globe
const HALF = SIZE / 2;
const FRAME_MS = 110;
const TURN_PER_FRAME = 0.045; // radians

const OCEAN = ["#0d3f94", "#1766c9", "#2c93ec", "#74cbff"];
const LAND = ["#0f6440", "#1f9a4c", "#48c75a", "#a4ec7c"];

// The S is a disc with two bays cut into it: one open to the right, one to the left.
function inS(col, row) {
  const upperBay = row >= 6 && row <= 9 && col >= 8 + (row === 6 || row === 9 ? 1 : 0);
  const lowerBay = row >= 15 && row <= 18 && col <= 16 - (row === 15 || row === 18 ? 1 : 0);
  return !upperBay && !lowerBay;
}

// Rounded continents: [longitude, latitude, width, height] in radians
const CONTINENTS = [
  [0.2, 0.65, 0.62, 0.42], [0.55, 0.2, 0.3, 0.34], [0.95, -0.45, 0.4, 0.62],
  [2.5, 0.75, 0.55, 0.36], [2.55, -0.05, 0.48, 0.6], [3.35, 0.6, 0.85, 0.45],
  [3.9, 0.1, 0.34, 0.36], [4.75, -0.5, 0.46, 0.32], [5.5, 0.35, 0.26, 0.3],
];

function isLand(lon, lat) {
  if (Math.abs(lat) > 1.22) return true;
  return CONTINENTS.some(([x, y, w, h]) => {
    const dx = Math.atan2(Math.sin(lon - x), Math.cos(lon - x)) / w;
    const dy = (lat - y) / h;
    return dx * dx + dy * dy + 0.22 * Math.sin(lon * 7 + lat * 9) < 1;
  });
}

function drawGlobe(ctx, turn) {
  ctx.clearRect(0, 0, SIZE, SIZE);
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      const x = (col + 0.5 - HALF) / HALF;
      const y = (HALF - row - 0.5) / HALF;
      const d = x * x + y * y;
      if (d > 1 || !inS(col, row)) continue;
      const z = Math.sqrt(1 - d);
      const light = x * 0.42 + y * 0.55 + z * 0.72;
      const shade = light > 0.9 ? 3 : light > 0.6 ? 2 : light > 0.2 ? 1 : 0;
      const land = isLand(Math.atan2(x, z) + turn, Math.asin(y));
      ctx.fillStyle = (land ? LAND : OCEAN)[shade];
      ctx.fillRect(col, row, 1, 1);
    }
  }
}

export default function Logo() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    let turn = 0.2;
    drawGlobe(ctx, turn);
    if (prefersStill()) return;
    const id = setInterval(() => {
      turn -= TURN_PER_FRAME;
      drawGlobe(ctx, turn);
    }, FRAME_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <h1>
      <span className="visually-hidden">Fullspin</span>
      <span className="logo" aria-hidden="true">
        Full
        <canvas ref={ref} width={SIZE} height={SIZE} />
        pin
      </span>
    </h1>
  );
}
